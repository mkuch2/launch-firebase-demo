export default function Response({ name, response, likes, handleLike }) {
  return (
    <div
      container="response-display"
      style={{
        border: "1px solid #ccc",
        padding: "0.75rem",
        borderRadius: "8px",
        display: "flex",
        flexDirection: "column",
        gap: "0.25rem",
      }}
    >
      <p
        style={{
          fontWeight: "bold",
          margin: 0,
        }}
      >
        {name}
      </p>
      <p style={{ margin: 0 }}>{response}</p>
      <p style={{ margin: 0 }}>Likes: {likes}</p>
      <button onClick={handleLike}>Like</button>
    </div>
  );
}
