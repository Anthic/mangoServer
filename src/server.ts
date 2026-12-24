import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';

import router from './modelus/routes';



const app = express()


app.use(cors())

app.use(express.json())

app.use(router)
app.get('/', (req,res)=>{
    res.send({success : true, message : "Welcome to mango server"})
})
app.listen(config.port, ()=>{
    console.log(`😎 sever is running on the port 5000`);
})
async function server (){
try {
  await mongoose.connect(config.mongo_url as string)
  console.log(`😎 Database is connected successfully`);
} catch (error) {
    console.log(`😥 There is some problem in ${server}`);
}
}
server()

