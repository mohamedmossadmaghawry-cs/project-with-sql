const router = require("express").Router();
const PostController = require("../controller/post.controller");

// Create Post
router.post("/", PostController.create);

// Get all Posts
router.get("/", PostController.getAll);

// Get Post by ID
router.get("/:id", PostController.getById);

// Update Post
router.put("/:id", PostController.update);

// Delete Post
router.delete("/:id", PostController.delete);

module.exports = router;