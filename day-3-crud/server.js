const express = require('express')

const app = express();

app.use(express.json());

let users =[]


//READ
app.get('/',(req,res)=>{
    res.send(users);
})

app.post('/create',(req,res)=>{
    let body = req.body;
    users.push(body);
    res.send("users saved successfully")
})

app.delete('/delete/:id',(req,res)=>{
    let {id} = req.params;

    
    let userdata=users.filter((val)=>val.id!==id)
    users = userdata;
    res.send("users deleted successfully")
})

// app.put('/update/:id',(req,res)=>{
//     let {id} = req.params;

//     let body = req.body;

//     let updatedUser = users.map((val)=>{
//         if(val.id ===id){
          
//         return {...val,...body}
//         }else{
//             return val
//         }

//     })

//     res.send("users updated successfully")

// })
app.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const body = req.body;

    users = users.map((user) => {
        if (String(user.id) === String(id)) {
            return {
                ...user,
                ...body
            };
        }

        return user;
    });

    res.send("User updated successfully");
});
let port = 3000
app.listen(port,()=>{ console.log(`Server running on port ${port}`)})