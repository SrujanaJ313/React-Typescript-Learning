import "./Header.css";
import logoImage from "../assets/react.svg";

function Header() {
  return (
    <header className="header-container">
      <img src={logoImage} alt="Logo" className="header-logo" />
    </header>
  );
}

export default Header;
