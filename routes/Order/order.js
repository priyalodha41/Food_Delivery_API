const express = require('express');
const route = express.Router();
const { createOrder, allOrders,singleOrder,updateOrder,deleteOrder} = require('../../Controllers/Order/order');
const { authPermission, authMiddleware } = require('../../Middleware/auth/auth_user');


route.post('/',authMiddleware,authPermission('user'),createOrder);
route.get('/',authMiddleware,authPermission('user','admin','owner'),allOrders);
route.get('/:id',authMiddleware,authPermission('user','admin','owner'),singleOrder);
route.put('/:id',authMiddleware,authPermission('owner','admin'),updateOrder);
route.delete('/:id',authMiddleware,authPermission('admin'),deleteOrder);

module.exports=route;