const express = require('express');
const { createRestaurant, allRestaurant,singleRestaurant, deleteRestaurant, updateRestaurant } = require('../../Controllers/restaurant/restaurant_controller');
const { authMiddleware, authPermission } = require('../../Middleware/auth/auth_user');

const route = express.Router();

route.post('/',authMiddleware,authPermission('owner','admin'),createRestaurant);
route.get('/:id',authMiddleware,authPermission('admin','user','owner'),singleRestaurant);
route.get('/',authMiddleware,authPermission('admin','user','owner'),allRestaurant);
route.delete('/:id',authMiddleware,authPermission('owner','admin'),deleteRestaurant);
route.put('/:id',authMiddleware,authPermission('owner','admin'),updateRestaurant);














module.exports=route;