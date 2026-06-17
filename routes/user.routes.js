const router = require("express").Router();
const UserController = require("../Controller/user.controller");

// Create User
router.post("/", UserController.create);

// Get all Users
router.get("/", UserController.getAll);

// Get User by ID
router.get("/:id", UserController.getById);

// Update User
router.put("/:id", UserController.update);

// Delete User
router.delete("/:id", UserController.delete);

module.exports = router;