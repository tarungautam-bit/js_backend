const notesModel = require('../models/notes.model')
const createNotesController = async(req,res)=>{
    try{
        let {title,description} = req.body;
        let newNote = await notesModel.create({
            title,
            description
        })

        return res.status(201).json({
            message:"Note created successfully",
            data :newNote
        });

    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }

}

const getAllNotesController = async(req,res)=>{
    try{
        const allNotes = await notesModel.find();

        return res.status(200).json({

            message:"All Notess fetched",
            data:allNotes

        });
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

const getSingleNoteController = async(req,res)=>{
    try{
        let noteId = req.params.id;
        let note = await notesModel.findById(noteId)

        return res.status(200).json({
            message:"Note Found",
            data :note
        })

    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

//update by put

const updateNotesController = async (req,res)=>{

    try{
        let noteId = req.params.id;
        let body = req.body
        let upadatedNote = await notesModel.findByIdAndUpdate(noteId,body,{
                new:true,
            });

        return res.status(200).json({
            message:"Notes updated successfully",
            data:upadatedNote
            
        })
    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

const deletetNoteController = async(req,res)=>{
    try{
        let noteid = req.params.id;
        await notesModel.findByIdAndDelete(noteid);

        return res.status(200).json({
            message:"Note Deleted Successfully"
        })

    }catch(e){
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}



const singleEntityUpdateController = async(req,res)=>{

    try{

        // console.log(req)

        let noteId = req.params.id;
        let body = req.body;
        let upadatedNote = await notesModel.findByIdAndUpdate(noteId,body,{
            new:true
        })

        res.status(200).json({
            "message":"Notes updated",
            "note":upadatedNote
        })

    }catch(e){
        return res.status(500).json({
            "message":"Internal Server Error"
        })
    }
}


module.exports = {
    createNotesController,
    getAllNotesController,
    getSingleNoteController,
    updateNotesController,
    deletetNoteController,
    singleEntityUpdateController
};