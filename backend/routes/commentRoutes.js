const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
  addComment,
  getCommentsByPost,
  deleteComment,
} = require("../controllers/commentController");

router.get("/:postId", getCommentsByPost);
router.post("/", protect, addComment);
router.delete("/:id", protect, deleteComment);

module.exports = router;
