import User from '../models/User.js';

const create = (body) => User.create(body);

const findById = (id) => User.findById(id);

export default {
  create,
  findById,
};
