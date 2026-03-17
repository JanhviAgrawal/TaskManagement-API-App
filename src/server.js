require('dotenv').config();
const express = require('express');

require('./config/db.config');

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', require('./routes/index'));

app.listen(PORT, (err)=>{
    if(err){
        console.log("Server Not Started, Error : ", err);
        return;
    }
    console.log('Server Started Succesfully...🚀');
});