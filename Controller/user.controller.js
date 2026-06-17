const UserService = require("../services/user.service");

class UserController {
  static async create(req, res) {
    const user = await UserService.createUser(req.body);
    res.json(user);
  }

  static async getAll(req, res) {
    const users = await UserService.getAllUsers();
    res.json(users);
  }

  static async getById(req, res) {
    const user = await UserService.getUserById(req.params.id);
    res.json(user);
  }

  static async update(req, res) {
    const user = await UserService.updateUser(req.params.id, req.body);
    res.json(user);
  }

  static async delete(req, res) {
    await UserService.deleteUser(req.params.id);
    res.json({ message: "User deleted" });
  }
}

module.exports = UserController;