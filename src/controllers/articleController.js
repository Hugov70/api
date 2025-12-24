import articleService from '../services/articleService.js';

class ArticleController {
  async create(req, res) {
    try {
      const { title, text, userRole } = req.body;

      if (!title || !text) {
        return res.status(400).json({ msg: 'Title and text are required' });
      }

      const article = await articleService.create({
        title,
        text,
        author: req.user.id,
      });

      return res.status(201).json(article);
    } catch (err) {
      return res.status(500).json({ msg: 'Error creating article', error: err.message });
    }
  }
}

export default new ArticleController();

