import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { styles } from "../styles";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Decode user from token safely
  let userId = null;

  try {
    if (token) {
      userId = JSON.parse(atob(token.split(".")[1])).id;
    }
  } catch {
    console.log("Invalid token");
  }

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data);
    } catch {
      toast.error("Failed to load post");
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch {
      toast.error("Failed to load comments");
    }
  };

  const handleAddComment = async () => {
    if (!token) {
      toast.error("Login required");
      return navigate("/login");
    }

    if (!text.trim()) {
      return toast.error("Comment cannot be empty");
    }

    try {
      await API.post("/comments", {
        text,
        postId: id,
      });

      toast.success("Comment added");
      setText("");
      fetchComments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add comment");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);

      toast.success("Comment deleted");
      fetchComments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const handleDeletePost = async () => {
    try {
      await API.delete(`/posts/${post._id}`);

      toast.success("Post deleted");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  if (!post) return <div style={styles.page}><h3>Loading...</h3></div>;

  const isOwner = post.author?._id === userId;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>{post.title}</h2>
        <p>{post.content}</p>
        <small>By: {post.author?.name}</small>

        <div style={{ marginTop: 10 }}>
          {isOwner && (
            <>
              <button
                style={styles.button}
                onClick={() => navigate(`/edit/${post._id}`)}
              >
                Edit
              </button>

              <button
                style={styles.dangerButton}
                onClick={handleDeletePost}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      <h3>Comments</h3>

      <div style={styles.card}>
        <textarea
          style={styles.textarea}
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button style={styles.button} onClick={handleAddComment}>
          Add Comment
        </button>
      </div>

      {comments.length === 0 && <p>No comments yet</p>}

      {comments.map((c) => {
        const isCommentOwner = c.author?._id === userId;

        return (
          <div key={c._id} style={styles.card}>
            <p>{c.text}</p>
            <small>{c.author?.name}</small>

            {isCommentOwner && (
              <div style={{ marginTop: 8 }}>
                <button
                  style={styles.dangerButton}
                  onClick={() => handleDeleteComment(c._id)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default PostDetails;
