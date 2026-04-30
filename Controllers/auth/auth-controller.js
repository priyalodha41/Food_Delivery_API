const user=require('../../Model/User/User_Model')
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');


const Registration=async(req,res)=>{

   try{
        let {name,email,password,role}=req.body;
        const existingUser=await user.findOne({email});
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        if(role =='admin'){
            return res.status(403).json({
                message: "You cannot register as admin"
            });
         }
        const hashPassword=await bcrypt.hash(password,12);
        const User=await user.create({
            name,email, password:hashPassword,role
        });
        res.status(201).json({
            message: "User registered successfully",
            data:{
                name:User.name,
                role:User.role,
                email:User.email
            }
        });

   }catch(err){
        console.log(err);
        res.status(500).json({ message: err.message });
   }
}
const login = async (req, res) => {
    try {
        let { email,password } = req.body;
        const existingUser = await user.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (isMatch) {

            const token= jwt.sign({
                id:existingUser._id,
                role: existingUser.role
            },process.env.SECURE_SECRET_KEY, { expiresIn: "1h" })
            res.status(200).json({
                message: "User Login successfully",
                token:token,
                id:existingUser._id,
            });



        } else {
            res.status(401).json({
                message: "Invalid credentials"
            });
        }

    } catch (err) {
        res.status(500).json({ 
            success:false,
            message: err.message
         });
    }
}


module.exports={
    Registration,login
}