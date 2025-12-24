
import dotenv from 'dotenv';
const env = process.env.NODE_ENV || 'development';
dotenv.config({ path: `.env.${env}` });
console.log('Running in:', env);
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import connectDatabase from './database/db.js';
import authRoutes from './routes/authRoutes.js';
import articlesRoutes from './routes/articlesRoute.js';


connectDatabase();


class App {
  constructor() {
    this.app = express();
    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(helmet());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(express.json());
  }

  routes() {
    this.app.use('/auth', authRoutes);
    this.app.use('/articles', articlesRoutes);
  }
}

export default new App().app;
