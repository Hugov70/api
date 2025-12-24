import { Router } from 'express';
import authController from '../controllers/AuthController.js';

const router = new Router();

router.post('/login', authController.login);
router.post('/register', authController.register);

export default router;
