import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const findUserByEmail = (email) => User.findOne({ email }).select('+password');

const generateToken = (id, name, email, role) => jwt.sign({
  id, name, email, role,
}, process.env.JWT_SECRET, { expiresIn: '7d' });

export { findUserByEmail, generateToken };
