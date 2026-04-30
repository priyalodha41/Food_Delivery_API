const mongoose=require('mongoose');

const orderitemsSchema=new mongoose.Schema({
    orderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',  
        required: true
    },
    menuId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'menu',  
        required: true
    },
    quantity:{
        type:Number,
        required:true,
        min:0,
    }

},{
    timestamps:true,
})
module.exports=mongoose.model('orderItems',orderitemsSchema);;