import Article from '../models/Article.js';

const create = async (data) => {
  return await Article.create(data);
};

export default {
  create,
};

