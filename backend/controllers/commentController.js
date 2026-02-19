const Comment = require("../models/Comment");


// ADD COMMENT
const addComment = async (req, res) => {
  try {
    const { text, postId } = req.body;

    if (!text || !postId)
      return res.status(400).json({ message: "Missing fields" });

    const comment = await Comment.create({
      text,
      postId,
      author: req.user,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET COMMENTS FOR A POST
const getCommentsByPost = async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE COMMENT (Only Owner)
const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment)
      return res.status(404).json({ message: "Comment not found" });

    if (comment.author.toString() !== req.user)
      return res.status(403).json({ message: "Not allowed" });

    await comment.deleteOne();

    res.json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addComment,
  getCommentsByPost,
  deleteComment,
};
