import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { styles } from "../styles";


function Home() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const fetchPosts = async () => {
    try {
      const res = await API.get(`/posts?page=${page}&search=${search}`);
      setPosts(res.data.posts);
    } catch (err) {
      console.error("Error fetching posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page, search]);

  return (
    <div style={styles.page}>
      <h2>Blog Posts</h2>

      <input
        style={styles.input}
        placeholder="Search posts..."
        value={search}
        onChange={(e) => {
          setPage(1); // reset page on search
          setSearch(e.target.value);
        }}
      />

 <div style={{ marginTop: 20 }}>
        {posts.length === 0 && <p>No posts found</p>}
     

      {posts.map((post) => (
        <div
          key={post._id}
         style={styles.card}>
          <h3
          style={styles.title}
              onClick={() => navigate(`/posts/${post._id}`)}
          >
            {post.title}
          </h3>

          <p>{post.content}</p>
        <small>By: {post.author?.name || "Unknown"}</small>
        </div>
      ))}
    </div>
      <div style={{ marginTop: 20 }}>
        <button
            style={styles.button}
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

     <span style={{ margin: "0 10px", fontWeight: "bold" }}>
          Page {page}
        </span>

        <button
          style={styles.button}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;
