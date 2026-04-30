const order=require('../../Model/Order/order');
const Restaurant = require('../../Model/Restaurant/Restaurant');

const createOrder=async(req,res)=>{
    try {
        const userId = req.user.id;
        const {restaurantId,totalAmount}=req.body;
        const newOrder = await order.create({ userId, restaurantId, totalAmount });
        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: newOrder
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error creating order",
            error: error.message
        });
    }
};
const allOrders = async (req, res) => {
    try {
      
        const userId = req.user.id;
        const role = req.user.role;

        console.log("User ID:", userId);
        console.log("User Role:", role);
        let orders;
        if (role === 'admin') {
                 orders = await order.find()
                .populate('userId', 'name email')
                .populate('restaurantId', 'name location');
        }  
        else if (role === 'user') {
            orders = await order.find({ userId })
                .populate('userId', 'name email')
                .populate('restaurantId', 'name location');
        }
        else if (role === 'owner') {
            const restaurant = await Restaurant.findOne({ ownerId: userId });
            if (!restaurant) {
                return res.status(404).json({   
                    success: false,
                    message: "Restaurant not found for this owner"
                });
            }
            console.log(restaurant._id);
             orders = await order.find({ restaurantId: restaurant._id })
                .populate('userId', 'name email')
                .populate('restaurantId', 'name location');
        }
        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error fetching orders",
            error: error.message
        });
    }
};
const singleOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const orderID = await order
            .findById(id)
            .populate("userId", "name email")
            .populate("restaurantId", "name location");

        if (!orderID) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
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

            if (orderID.restaurantId._id.toString() !== restaurant._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to view this order"
                });
            }
        }
        if (req.user.role === "user") {
            if (orderID.userId._id.toString() !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to view this order"
                });
            }
        }

        res.status(200).json({
            success: true,
            message: "Order fetched successfully",
            data: orderID
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error fetching order",
            error: err.message
        });
    }
};
const deleteOrder= async(req,res)=>{
    try{
        const DeleteOrder= await order.findByIdAndDelete(req.params.id).populate('userId', 'name email').populate('restaurantId', 'name location');

        if(!DeleteOrder){    
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
            data: DeleteOrder
        }); 
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error deleting order",
            error: err.message
        });
    }
}
const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const existingOrder=await order.findById(id);
        if(!existingOrder){
            return res.status(404).json({   
                success: false,
                message: "Order not found"
            });
         }
        //  console.log(req.user);
        const restaurant = await Restaurant.findOne({ ownerId: req.user.id });
        console.log(restaurant);
         if(req.user.role==='owner' && existingOrder.restaurantId.toString() !== restaurant.id.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not the owner of this order"
            });
        }
        const updatedOrder = await order.findByIdAndUpdate(
            id,
            { totalAmount: req.body.totalAmount },
             { new: true }
        ).populate('userId', 'name email').populate('restaurantId', 'name location');

        res.status(200).json({
            success: true,
            data: updatedOrder
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports={createOrder, allOrders, singleOrder, deleteOrder, updateOrder};