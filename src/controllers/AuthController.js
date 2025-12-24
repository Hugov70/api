import bcrypt from 'bcrypt';
import { findUserByEmail, generateToken } from '../services/authService.js';
import usersService from '../services/usersService.js';

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) return res.status(400).send({ msg: 'Submit all fields to register' });

      const user = await findUserByEmail(email);

      if (user) return res.status(400).send({ msg: 'User already exists' });
      
      const newUser = await usersService.create({ name, email, password });
      return res.status(201).json(newUser);
    } catch (err) {
      return res.status(500).send(err);
    }
  }
  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).send({ msg: 'Submit all fields to login' });

      const user = await findUserByEmail(email);

      if (!user) return res.status(400).send({ msg: 'Email or password invalid' });

      const passwordIsValid = bcrypt.compareSync(password, user.password);

      if (!passwordIsValid) {
        return res.status(400).send({ msg: 'Email or password invalid' });
      }

      const token = generateToken(user.id, user.name, user.email, user.role);

      return res.status(200).json({
        token,
        user: {
          id: user.id, name: user.name, email: user.email, role: user.role
        },
      });
    } catch (err) {
      return res.status(500).send(err);
    }
  }
}

export default new AuthController();
