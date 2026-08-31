const create  = (req,res)=>{
    console.log(req.body);
    console.log(req.files);

    res.status(200).json({
        "Message":"Data Recieved"
    })
}

module.exports = {create}