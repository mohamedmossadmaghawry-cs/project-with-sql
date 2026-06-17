const { User, Post } = require("../models");

class UserService {
  static async createUser(data) {
    return await User.create(data);
  }

  static async getAllUsers() {
    return await User.findAll({
      include: "posts",
    });
  }

  static async getUserById(id) {
    return await User.findByPk(id, {
      include: "posts",
    });
  }

  static async updateUser(id, data) {
    await User.update(data, {
      where: { id },
    });

    return this.getUserById(id);
  }

  static async deleteUser(id) {
    return await User.destroy({
      where: { id },
    });
  }
}

module.exports = UserService;