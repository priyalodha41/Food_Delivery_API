const mongoose=require('mongoose');

const orderSchema=new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',  
        required: true
    },
    restaurantId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'restaurant',  
        required: true
    },
    status:{
        type:String,
        enum:["pending","fulfilled","goingon"],
        default:"pending",
    },
    totalAmount:{
        type:Number,
        required:true,
    }

},{
    timestamps:true,
})
module.exports=mongoose.model('Order',orderSchema);;