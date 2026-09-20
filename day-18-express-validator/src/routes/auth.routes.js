import {Router}  from 'express';
import { register } from '../controllers/auth.controller.js';
import { registerValidation } from '../validators/auth.validators.js';


const router = Router();

/**
 * POST /api/auth/register
 * req.body = {email,phone,password}
 * **/
router.post('/register',registerValidation,register);


export default router;
