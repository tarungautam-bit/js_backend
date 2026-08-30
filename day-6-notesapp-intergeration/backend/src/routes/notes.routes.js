const express = require('express');
const {createNotesController,getAllNotesController, getSingleNoteController, updateNotesController,deletetNoteController, singleEntityUpdateController} = require('../controllers/notes.controller');

const router = express.Router();


router.post('/create', createNotesController)

router.get('/allNotes',getAllNotesController)

router.get('/:id',getSingleNoteController);

router.put('/:id',updateNotesController);

router.patch('/:id/single',singleEntityUpdateController)


router.delete('/:id',deletetNoteController)


module.exports = router;

