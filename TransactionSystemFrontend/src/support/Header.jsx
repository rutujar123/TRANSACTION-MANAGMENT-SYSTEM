import "./Header.css";
import logo from "../logo-removebg-preview.png";


export default function Header({ isLoggedIn, onLogin, onLogout }) {
  return (
    <header className="support-header">
      {/* Left - Logo */}
      <div className="header-left">
        <img src={logo} alt="Movino Logo" className="header-logo" />
      </div>

      {/* Center - Title */}
      <div className="header-center">
        <h1>Support Dashboard</h1>
       
      </div>

     

      <div className="header-right">
  <button
    className="auth-btn logout"
    onClick={() => {
      onLogout(); // optional – state reset
      window.location.href = "/login"; // 🔥 login page
    }}
  >
    Logout
  </button>
</div>
    </header>
  );
}