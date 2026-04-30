const express=require('express');
const route=express.Router();

const authUser=require('../auth/auth_routes');
const Restaurant=require('../restaurant/restaurant_route');
const menu=require('../menu/menu');
const order=require('../Order/order');
const orderItems=require('../OrderItems/orderitems');

route.use('/auth',authUser);
route.use('/restaurant',Restaurant)
route.use('/menu',menu);
route.use('/order',order);
route.use('/orderItems',orderItems);



module.exports=route;