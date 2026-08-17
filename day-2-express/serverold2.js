const express = require('express')

const app = express();


app.get('/',(req,res)=>{
    res.send('ok got it')
});

app.listen(3000,()=>{
    console.log('Server is running on 3000')
})