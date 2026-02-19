import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Login required");
      return navigate("/login");
    }

    try {
      await API.post(
        "/posts",
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

    //   alert("Post created");
    toast.success("Post created");

      navigate("/");
    } catch (err) {
    //   alert(err.response?.data?.message || "Error creating post");
        toast.error("Error creating post");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br /><br />

      <button onClick={handleCreate}>Submit</button>
    </div>
  );
}

export default CreatePost;

// import { useState } from "react";
// import API from "../services/api";

// function CreatePost() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   const handleCreate = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       await API.post(
//         "/posts",
//         { title, content },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       alert("Post created");
//       window.location.href = "/";
//     } catch (err) {
//       alert(err.response?.data?.message || "Error creating post");
//     }
//   };

//   return (
//     <div>
//       <h2>Create Post</h2>
//       <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
//       <textarea
//         placeholder="Content"
//         onChange={(e) => setContent(e.target.value)}
//       />
//       <button onClick={handleCreate}>Submit</button>
//     </div>
//   );
// }

// export default CreatePost;
