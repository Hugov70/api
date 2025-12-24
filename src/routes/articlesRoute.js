import { Router } from 'express';
import articleController from '../controllers/articleController.js';
import loginRequired from '../middlewares/loginRequired.js';

const router = new Router();

router.post('/post', loginRequired, articleController.create);

export default router;

