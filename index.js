const express=require('express');
const app=express();
const dotenv=require('dotenv');
dotenv.config();
const port=process.env.PORT_NUMBER || 3000;
const route=require('./routes/common_routes/route');

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use('/api',route);

const db=require('./config/db');
db();


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
    console.log(`http://localhost:${port}/api`);
})