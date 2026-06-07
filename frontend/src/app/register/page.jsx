import "../Style/Register.css";

export default function Register() {
  return (
    <div className="register-page">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="register-card">

        <h1>Create Account</h1>
        <p>Join us and start your career journey today</p>

        <form>

          <div className="input-row">
            <input
              type="text"
              placeholder="First Name"
            />

            <input
              type="text"
              placeholder="Last Name"
            />
          </div>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <input
            type="password"
            placeholder="Confirm Password"
          />

          <label className="terms">
            <input type="checkbox" />
            I agree to the Terms & Conditions
          </label>

          <button type="submit">
            Create Account
          </button>

        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="login-link">
          Already have an account?
          <a href="/login"> Login</a>
        </p>

      </div>

    </div>
  );
}