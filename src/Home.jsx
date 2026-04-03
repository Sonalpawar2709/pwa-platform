import { useState, useEffect } from "react";

function Home() {
  const [post, setPost] = useState("");
  const [posts, setPosts] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Detect online/offline
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const addPost = () => {
    if (!post.trim()) return;

    const newPost = {
      text: post,
      time: new Date().toLocaleTimeString(),
    };

    setPosts([newPost, ...posts]);
    setPost("");
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <h1 style={styles.title}>🚀 PWA Platform</h1>
      <p style={styles.subtitle}>Create posts even when offline</p>

      {/* Online / Offline Status */}
      <div
        style={{
          ...styles.status,
          backgroundColor: isOnline ? "#d4edda" : "#f8d7da",
          color: isOnline ? "#155724" : "#721c24",
        }}
      >
        {isOnline ? "🟢 You are Online" : "🔴 You are Offline (Will sync later)"}
      </div>

      {/* Input Section */}
      <div style={styles.card}>
        <input
          type="text"
          placeholder="Write something..."
          value={post}
          onChange={(e) => setPost(e.target.value)}
          style={styles.input}
        />

        <button onClick={addPost} style={styles.button}>
          Add
        </button>
      </div>

      {/* Posts */}
      <div style={styles.postContainer}>
        {posts.length === 0 ? (
          <p style={styles.empty}>No posts yet 🚀</p>
        ) : (
          posts.map((p, i) => (
            <div key={i} style={styles.post}>
              <p>{p.text}</p>
              <small>{p.time}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial",
    textAlign: "center",
  },
  title: {
    color: "#333",
  },
  subtitle: {
    color: "#777",
    marginBottom: "10px",
  },
  status: {
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "15px",
    fontWeight: "bold",
  },
  card: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(45deg, #6a11cb, #2575fc)",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  postContainer: {
    marginTop: "20px",
  },
  post: {
    background: "#f1f3f6",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px",
    textAlign: "left",
  },
  empty: {
    color: "#aaa",
  },
};

export default Home;