const express = require('express');
const { createMenu, singleMenu, allMenu, deleteMenu, updateMenu} = require('../../Controllers/Menu/menu');
const { authMiddleware, authPermission } = require('../../Middleware/auth/auth_user');


const route = express.Router();

route.post('/',authMiddleware,authPermission('owner','admin'),createMenu);
route.get('/:id',authMiddleware,authPermission('owner','user','admin'),singleMenu);
route.get('/',authMiddleware,authPermission('owner','user','admin'),allMenu);
route.delete('/:id',authMiddleware,authPermission('owner','admin'),deleteMenu);
route.put('/:id',authMiddleware,authPermission('owner','admin'),updateMenu);









module.exports=route;