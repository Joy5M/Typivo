function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navLogo">Typivo</h2>

      <div className="navLinks">
        <a href="#">Home</a>
        <a href="#">Lessons</a>
        <a href="#">Practice</a>
        <a href="#">Dashboard</a>
      </div>

      <button className="loginBtn">
        Login
      </button>
    </nav>
  );
}

export default Navbar;