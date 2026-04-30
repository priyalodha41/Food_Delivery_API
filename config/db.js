const mongoose=require('mongoose');

const db=()=>{
    mongoose.connect(process.env.MONGO_URL).then(()=>{
        console.log("Database connected");
    }).catch((err)=>{
        console.error("Error in connecting to database",err);
    });

}

module.exports=db;