const mongoose=require('mongoose');

const restaurantSchema=new mongoose.Schema({
        name:{
            type:String,
            required:true,
            unique:true,
        },
        location:{
            type:String,
            required:true,
        },
        ownerId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'user',
            required:true
        }
},{
    timestamps:true,
})


module.exports=mongoose.model("restaurant",restaurantSchema);