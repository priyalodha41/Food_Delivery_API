const order = require('../../Model/Order/order');
const orderitems = require('../../Model/OrderItems/orderitems');
const Restaurant = require('../../Model/Restaurant/Restaurant');

const createorderitems = async (req, res) => {
    try {
        
        const existingOrder =await order.findById(req.body.orderId);
        if(!existingOrder){
            return res.status(404).json({  
                success: false,
                message: "Order not found"
            });
        }
        if(existingOrder.userId.toString() !== req.user.id){
            return res.status(403).json({
                success: false,
                message: "You are not the owner of this order"
            });
        }
        const newOrderItems = await orderitems.create(req.body);
        res.status(201).json({
            success: true,
            message: "Order items created successfully",
            data: newOrderItems
        });
    } catch (error) {
       res.status(500).json({
            success: false,
            message: "Error creating newOrderItems ",
            error: error.message
        });
    }   
}

const allorderitems = async (req, res) => {
     try {
        const role = req.user.role;
        let orderItems;

        if (role === 'admin') {
            orderItems = await orderitems.find()
                .populate('orderId', 'totalAmount userId restaurantId')
                .populate('menuId', 'name price category');
        }

        else if(role==='user'){
            let userorders=await order.find({userId: req.user.id});
            const orderIds =userorders.map(order=>order._id);
            orderItems =await orderitems.find({orderId:orderIds}).populate('orderId', 'totalAmount')
             .populate('menuId', 'name price category');
        }
        else if(role==='owner'){
            const restaurant = await Restaurant.findOne({ ownerId: req.user.id });
            if (!restaurant) {
                return res.status(404).json({   
                    success: false, 
                    message: "Restaurant not found for this owner"
                });
            }
            let ownerRestaurant=await order.find({restaurantId:restaurant._id});
            const orderIds =ownerRestaurant.map(order=>order._id);
            orderItems =await orderitems.find({orderId:orderIds}).populate('orderId', 'totalAmount')
             .populate('menuId', 'name price category');
        }
         res.status(200).json({
            success: true,
            message: "Order items fetched successfully",
            data: orderItems
        });
     } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error fetching order items",
            error: error.message
        });
    }
};
const singleOrderItem = async (req, res) => {
    try {
        const { id } = req.params;

        const orderItemID = await orderitems
            .findById(id)
            .populate("orderId", "totalAmount userId restaurantId")
            .populate("menuId", "name price category");

        if (!orderItemID) {
            return res.status(404).json({
                success: false,
                message: "Order item not found",
            });
        }
        if (req.user.role === "user") {
            if (orderItemID.orderId.userId.toString() !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to view this order item"
                });
            }
        }
        if (req.user.role === "owner") {
            const restaurant = await Restaurant.findOne({ ownerId: req.user.id });

            if (!restaurant) {
                return res.status(404).json({
                    success: false,
                    message: "Restaurant not found for this owner"
                });
            }

            if (orderItemID.orderId.restaurantId.toString() !== restaurant._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to view this order item"
                });
            }
        }

        res.status(200).json({
            success: true,
            message: "Order item fetched successfully",
            data: orderItemID
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error fetching order item",
            error: err.message
        });
    }
};
const deleteOrderItem= async(req,res)=>{
    try{
        const DeleteOrderItem= await orderitems.findByIdAndDelete(req.params.id).
        populate('orderId','totalAmount').populate('menuId','name price category');

        if(!DeleteOrderItem){    
            return res.status(404).json({
                success: false,
                message: "Order item not found",
            });
        }
        else{
            res.status(200).json({
                success: true,
                message: "Order item deleted successfully",
                data: DeleteOrderItem
            }); 
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error deleting order item",
            error: err.message
        });
    }
}
const updateOrderItem = async (req, res) => {
    try {
        const { id } = req.params;


        const existingOrderItem= await orderitems.findById(id);
        if(!existingOrderItem){
            return res.status(404).json({
                success: false,
                message: "Order item not found"
            });
        }
        if (req.user.role === "owner") {
            const restaurant = await Restaurant.findOne({ ownerId: req.user.id });

            if (!restaurant) {
                return res.status(404).json({
                    success: false,
                    message: "Restaurant not found for this owner"
                });
            }

            const existingOrder = await order.findById(existingOrderItem.orderId);

            if (!existingOrder) {
                return res.status(404).json({
                    success: false,
                    message: "Order not found"
                });
            }

            if (existingOrder.restaurantId.toString() !== restaurant._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: "You are not the owner of this order item"
                });
            }
        }

        const updatedOrderItem = await orderitems.findByIdAndUpdate(
            id,
            {quantity : req.body.quantity},
            { new: true, runValidators: true }
        ).populate('orderId','totalAmount').populate('menuId','name price category');
        res.status(200).json({
            success: true,
            data: updatedOrderItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    createorderitems,
    allorderitems,
    singleOrderItem,
    deleteOrderItem,
    updateOrderItem
}