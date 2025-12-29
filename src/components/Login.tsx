import Footer from "./Footer";
import Header from "./Header";
import "./Login.css";

function Login() {
  return (
    <>
      <Header />
      <div className="login-container">
        {/* Header Section */}
        <div className="login-header">
          <h1 className="login-title">NHES</h1>
          <h1 className="login-title">WorkForce Connect</h1>
        </div>

        {/* Descriptive Text Block */}
        <div className="login-text-block">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum. Language
            about different services.
          </p>
        </div>

        {/* Call-to-Action Buttons */}
        <div className="login-buttons">
          <button className="login-button signup-button">Sign Up Here</button>
          <button className="login-button login-button-primary">
            Login Here
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;
