const PostService = require("../services/post.service");

class PostController {
  static async create(req, res) {
    const post = await PostService.createPost(req.body);
    res.json(post);
  }

  static async getAll(req, res) {
    const posts = await PostService.getAllPosts();
    res.json(posts);
  }

  static async getById(req, res) {
    const post = await PostService.getPostById(req.params.id);
    res.json(post);
  }

  static async update(req, res) {
    const post = await PostService.updatePost(req.params.id, req.body);
    res.json(post);
  }

  static async delete(req, res) {
    await PostService.deletePost(req.params.id);
    res.json({ message: "Post deleted" });
  }
}

module.exports = PostController;