const mongoose=require('mongoose');

const menuSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
        min:0,
    },
    category:{
        type:String,
        required:true,
    },
    restaurantId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'restaurant',  
        required: true
    }

},{
    timestamps:true,
})
module.exports=mongoose.model('menu',menuSchema);