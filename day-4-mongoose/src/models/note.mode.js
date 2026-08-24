const mongosee = require('mongoose');

let notesSchema = new mongosee.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        minlength:10,
    }
});

const notesModel = mongosee.model('notes',notesSchema);

module.exports =notesModel;