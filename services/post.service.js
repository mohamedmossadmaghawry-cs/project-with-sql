const { Post, User } = require("../models");

class PostService {
  static async createPost(data) {
    return await Post.create(data);
  }

  static async getAllPosts() {
    return await Post.findAll({
      include: "user",
    });
  }

  static async getPostById(id) {
    return await Post.findByPk(id, {
      include: "user",
    });
  }

  static async updatePost(id, data) {
    await Post.update(data, {
      where: { id },
    });

    return this.getPostById(id);
  }

  static async deletePost(id) {
    return await Post.destroy({
      where: { id },
    });
  }
}

module.exports = PostService;