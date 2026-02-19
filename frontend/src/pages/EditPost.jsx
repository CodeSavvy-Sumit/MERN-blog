import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { styles } from "../styles";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setTitle(res.data.title);
      setContent(res.data.content);
    } catch {
      toast.error("Failed to load post");
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/posts/${id}`, { title, content });

      toast.success("Post updated");
      navigate(`/posts/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div style={styles.page}>
      <h2>Edit Post</h2>

      <input
        style={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        style={styles.textarea}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button style={styles.button} onClick={handleUpdate}>
        Update Post
      </button>
    </div>
  );
}

export default EditPost;

