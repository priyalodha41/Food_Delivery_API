const express=require('express');
const route=express.Router();
const { Registration, login } = require('../../Controllers/auth/auth-controller');


route.post('/register', Registration);
route.post('/login',login);





module.exports=route;