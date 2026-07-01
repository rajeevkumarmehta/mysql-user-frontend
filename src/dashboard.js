
export default function Dashboard() {
    const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
    };

  return (
    <form >
      
      <button onClick={logout}>Logout</button>
    </form>
  );
}