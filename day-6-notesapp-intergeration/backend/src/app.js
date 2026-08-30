const express = require('express');
const notesModel = require('./models/notes.model');
const connectDB = require('../src/config/db');
const notesRoutes = require('./routes/notes.routes')
const cors = require('cors')

let app = express();

app.use(cors({
    origin:"http://localhost:5173"
}),
)


app.use(express.json())
app.use('/notes',notesRoutes);

app.get('/',(req,res)=>{res.send('Ok Got it')})





connectDB();



module.exports = app;