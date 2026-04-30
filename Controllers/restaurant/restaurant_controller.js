const restaurant=require('../../Model/Restaurant/Restaurant');

const createRestaurant=async(req,res)=>{

    try{

        const userid = req.user.id;
        req.body.ownerId = userid;
        const newRestaurant=await restaurant.create(req.body);
        res.status(201).json({
            success: true,
            message: "Restaurant added successfully",
            data: newRestaurant
        });
    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error in addingn a restaurant",
            error: err.message
        });
    }
}

const allRestaurant= async(req,res)=>{
    try{
        let restaurants;

        if (req.user.role === 'owner') {
            restaurants = await restaurant.find({ ownerId: req.user.id });
        } else {
            restaurants = await restaurant.find();
        }
        res.status(200).json({
            success: true,
            message: "Restaurant fetched successfully",
            data: restaurants
        })
    }catch(err){
         res.status(500).json({
            success: false,
            message: "Error in fetching the restaurant",
            error: err.message
        });
    }
}
const singleRestaurant=async(req,res)=>{
    const {id}=req.params;
    try{

        const restaurantID=await restaurant.findById(id);
        if(!restaurantID){
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }
        if(req.user.role==='owner' && restaurantID.ownerId.toString()!==req.user.id){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to view this restaurant",
            });
        }
        res.status(200).json({
            success: true,
            message: "Restaurant fetched successfully",
            data: restaurantID
        }); 
    }catch(err){
         res.status(500).json({
            success: false,
            message: "Error in fetching Restaurant",
            error: err.message
        });
    }
}

const deleteRestaurant=async(req,res)=>{
    try{
        
        const {id}=req.params;

        const existingRestaurant=await restaurant.findById(id);
        if(!existingRestaurant){
            return res.status(404).json({   
                success: false,
                message: "Restaurant not found",
            });
        }
        if(req.user.role=='owner' && existingRestaurant.ownerId.toString()!==req.user.id){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this restaurant",
            });
        }
        const deleteRestaurant=await restaurant.findByIdAndDelete(id);
            res.status(200).json({
                success: true,
                message: "Restaurant deleted successfully",
                data: deleteRestaurant
            }); 
    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error in deleting Restaurant",
            error: err.message
        });
    }
}

const updateRestaurant=async(req,res)=>{
try{
    const {id}=req.params;
        const existingRestaurant=await restaurant.findById(id); 
        if(!existingRestaurant){
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }   
        if(req.user.role=='owner' && existingRestaurant.ownerId.toString()!==req.user.id){
            return res.status(403).json({
                success: false, 
                message: "You are not authorized to update this restaurant",
            });
        }
    const updaterestaurant=await restaurant.findByIdAndUpdate(id,
        {name:req.body.name,location:req.body.location},
        { new: true, runValidators: true })
        res.status(200).json({
            success: true,
            data: updaterestaurant
        });
}catch(err){
    res.status(500).json({
            success: false,
            message: err.message
        });
}

}

module.exports={createRestaurant,allRestaurant,deleteRestaurant,singleRestaurant,updateRestaurant};