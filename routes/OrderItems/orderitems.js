const express = require('express');
const { createorderitems, allorderitems, singleOrderItem, updateOrderItem, deleteOrderItem } = require('../../Controllers/OrderItems/orderitems');
const { authMiddleware, authPermission } = require('../../Middleware/auth/auth_user');
const route = express.Router();


route.post('/',authMiddleware,authPermission('user'),createorderitems);
route.get('/',authMiddleware,authPermission('user','owner','admin'),allorderitems);
route.get('/:id',authMiddleware,authPermission('user','owner','admin'),singleOrderItem);
route.put('/:id',authMiddleware,authPermission('owner','admin'),updateOrderItem);
route.delete('/:id',authMiddleware,authPermission('admin'),deleteOrderItem);



module.exports = route;

