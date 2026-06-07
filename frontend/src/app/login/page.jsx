import "../Style/Login.css";

export default function Login() {
  return (
    <div className="login-page">

      <div className="floating-circle circle1"></div>
      <div className="floating-circle circle2"></div>

      <div className="login-card">

        <h1>Welcome Back</h1>
        <p>Sign in to continue your journey</p>

        <form>
          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit">
            Login
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="signup-text">
          Don't have an account?
          <a href="#"> Sign Up</a>
        </p>

      </div>
    </div>
  );
}