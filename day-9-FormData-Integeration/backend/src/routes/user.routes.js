const express = require('express')

const {create} = require('../controllers/user.controller')

const router  = express.Router();
const upload = require("../config/multer.config")

router.post("/create",upload.array("images"),create);

module.exports = router;
