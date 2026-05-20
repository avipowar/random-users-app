function UserCard({ user }) {
  const {title, first , last} = user.name
  const {large, medium, thumbnail} = user.picture
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      borderRadius: "12px",
      margin: "15px",
      padding: "20px",
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
      backgroundColor: "#ffffff",
      transition: "all 0.3s ease",
      cursor: "pointer",
      minWidth: "280px",
      textAlign: "center",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.15)";
      e.currentTarget.style.transform = "translateY(-5px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.1)";
      e.currentTarget.style.transform = "translateY(0)";
    }}>
      <img 
        src={user.picture.large} 
        alt="user" 
        width="100"
        height="100"
        style={{
          borderRadius: "50%",
          border: "4px solid #007bff",
          marginBottom: "15px",
          objectFit: "cover"
        }} 
      />
      <h3 style={{
        margin: "10px 0 5px 0",
        fontSize: "18px",
        fontWeight: "600",
        color: "#333",
        letterSpacing: "0.5px"
      }}>
        {title + " " + first + " " +  last}
      </h3>
      <p style={{
        margin: "8px 0 0 0",
        fontSize: "14px",
        color: "#666",
        wordBreak: "break-all"
      }}>
        {user.email}
      </p>
    </div>
  );
} 

export default UserCard;