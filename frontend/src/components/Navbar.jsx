import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={{ margin: 0 }} >Blogging Adda</h2>
      <h5 style={{ margin: 0, fontWeight: "normal", color: "gray" }}>
          always curious
        </h5>
      
      

      <div>
        <Link style={styles.link} to="/">Home</Link>

        {token ? (
          <>
            <Link style={styles.link} to="/create">Create Post</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link style={styles.link} to="/login">Login</Link>
            <Link style={styles.link} to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    borderBottom: "1px solid gray",
    marginBottom: 20,
    
  },
  link: {
    marginRight: 15,
    textDecoration: "none",
  },
};

export default Navbar;
