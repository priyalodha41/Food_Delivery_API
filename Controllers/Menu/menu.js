const menu=require('../../Model/Menu/menu');
const Restaurant = require('../../Model/Restaurant/Restaurant');

const createMenu = async (req, res) => {
    try {
        const { name, price, category } = req.body;

        if (!name || !price || !category) {
            return res.status(400).json({
                success: false,
                message: "Name, price and category are required"
            });
        }

        let restaurantId;

        if (req.user.role === "owner") {
            const restaurant = await Restaurant.findOne({ ownerId: req.user.id });
            if (!restaurant) {
                return res.status(404).json({
                    success: false,
                    message: "Restaurant not found for this owner"
                });
            }

            restaurantId = restaurant._id;
        } else {
            restaurantId = req.body.restaurantId;
        }

        const newMenu = await menu.create({
            name,
            price,
            category,
            restaurantId
        });

        res.status(201).json({
            success: true,
            message: "Menu created successfully",
            data: newMenu
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating menu",
            error: error.message
        });
    }
};
const allMenu = async (req, res) => {
    try {
        if(req.user.role==='owner'){
           const restaurant = await Restaurant.findOne({ ownerId: req.user.id });
            if (!restaurant) {
                return res.status(404).json({
                    success: false,
                    message: "Restaurant not found for this owner"
                });
            }   
            console.log(restaurant);
            const menus = await menu.find({ restaurantId: restaurant._id }).populate('restaurantId', 'name'); 
            return res.status(200).json({
                success: true,
                message: "Menu fetched successfully",
                data: menus
            });
            console.log(menus);
        }
        const menus = await menu.find().populate('restaurantId', 'name'); 

        res.status(200).json({
            success: true,
            message: "Menu fetched successfully",
            data: menus
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in fetching menus ",
            error: error.message
        });
    }
};
const singleMenu = async (req, res) => {

    const {id} = req.params;

    try{
        const existingMenu = await menu.findById(id);

        if (!existingMenu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found",
            });
        }
        const restaurant = await Restaurant.findById(existingMenu.restaurantId);
        if(req.user.role==='owner' && restaurant._id.toString() !== existingMenu.restaurantId.toString()){
            return res.status(403).json({
                success: false, 
                message: "You are not authorized to view menu for this restaurant"
            });
        }   
        const menuID= await menu.findById(id).populate('restaurantId', 'name'); 
            res.status(200).json({
                success: true,
                message: "menu fetched successfully",
                data: menuID
            }); 
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error fetching category",
            error: err.message
        });
    }
};

const deleteMenu= async(req,res)=>{
    try{
        const existingMenu = await menu.findById(req.params.id);

        if (!existingMenu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found",
            });
        }

        const restaurant = await Restaurant.findById(existingMenu.restaurantId);
        if(req.user.role==='owner' && restaurant._id.toString() !== existingMenu.restaurantId.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete menu for this restaurant"
            });
        }
        const deletemenu= await menu.findByIdAndDelete(req.params.id);
            res.status(200).json({
                success: true,
                message: "Menu deleted successfully",
                data: deletemenu
            }); 
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error deleting menu",
            error: err.message
        });
    }
}
const updateMenu = async (req, res) => {
    try {
        const { id } = req.params;
           const existingMenu = await menu.findById(id);

        if (!existingMenu) {
            return res.status(404).json({
                success: false,
                message: "Menu not found",
            });
        }
        const restaurant = await Restaurant.findById(existingMenu.restaurantId);
        if(req.user.role==='owner' && restaurant._id.toString() !== existingMenu.restaurantId.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update menu for this restaurant"
            });
        }
        const updatedMenu = await menu.findByIdAndUpdate(
            id,
            { name: req.body.name,price:req.body.price,category:req.body.category },
            { new: true, runValidators: true }
        ).populate('restaurantId', 'name'); 
        res.status(200).json({
            success: true,
            message:"Menu Updated Succesfully",
            data: updatedMenu
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports={createMenu,updateMenu,deleteMenu,singleMenu,allMenu};