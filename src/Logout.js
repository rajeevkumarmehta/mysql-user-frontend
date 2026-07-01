const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

<button onClick={logout}>Logout</button>