const express = require('express');

const app = express();

const cors = require('cors');

const userRoutes = require('./routes/user.routes');

app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json());

app.use('/',userRoutes);



module.exports=app;