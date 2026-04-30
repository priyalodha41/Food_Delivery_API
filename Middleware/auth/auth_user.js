const jwt=require('jsonwebtoken');

const authMiddleware=(req,res,next)=>{
    try{
        const token = req.headers.authorization.split(" ")[1];
         if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        const tokenVerify=jwt.verify(token,process.env.SECURE_SECRET_KEY);
            if(!tokenVerify){
                return res.status(401).json({
                    message:"Token is not verifed"
                })
            }

        req.user=tokenVerify;
        next();
    }catch{
         return res.status(401).json({
            succes:false,
             message: "Invalid token" 
        });
    }
}

const authPermission = (...roles) => {
    return (req, res, next) => {
        if (roles.includes(req.user.role)) {
            return next();
        } else {
            return res.status(403).json({
                message: "Access Denied"
            });
        }
    };
};


module.exports={
    authMiddleware,authPermission
}