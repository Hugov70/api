import jwt from 'jsonwebtoken';

import userService from '../services/usersService.js';

export default async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({
      errors: ['Login required'],
    });
  }

  const [schema, token] = authorization.split(' ');
  if (schema !== 'Bearer') {
    return res.send(401);
  }

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    const { id, role } = data;

    const user = await userService.findById(id);
    if (!user) {
      return res.status(401).json({
        errors: ['Invalid user'],
      });
    }

    req.user = user;

    return next();
  } catch (e) {
    return res.status(401).json({
      errors: ['Invalid token'],
    });
  }
};
