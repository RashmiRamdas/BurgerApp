import React from "react";
import { FaFacebookF, FaGithub } from "react-icons/fa";
import { FaTwitter, FaGoogle } from "react-icons/fa6";

const Login = () => {
  const [isLogin, setIsLogin] = React.useState(true);

  const toggleLoginType = () => {
    setIsLogin((prev) => !prev);
  };

  return (
    <div className="login-page">
      <div className="login-page__type">
        <button
          onClick={toggleLoginType}
          //   className="login-page__login login-page__btn"
          className={`login-page__login login-page__btn login-page__btn${isLogin ? "--active" : ""}`}
        >
          Log In
        </button>
        <button
          onClick={toggleLoginType}
          className={`login-page__register login-page__btn login-page__btn${!isLogin ? "--active" : ""}`}
        >
          {" "}
          Register
        </button>
      </div>
      <p className="login-page__text">
        {isLogin ? "Sign In" : "Sign Up"} with:
      </p>
      <div className="login-page__login-options">
        <p>
          <FaFacebookF />
        </p>
        <p>
          <FaTwitter />
        </p>
        <p>
          <FaGoogle />
        </p>
        <p>
          {" "}
          <FaGithub />
        </p>
      </div>
      <p className="login-page__text">or:</p>
      <form className="login-page__form">
        <input
          className="login-page__form__text"
          name="email"
          type="text"
          placeholder="Email adress"
        />
        <input
          className="login-page__form__text"
          name="password"
          type="password"
          placeholder="Password"
        />
        {isLogin ? (
          <div className="login-page__form__options">
            <span>
              <input type="checkbox" name="remember" /> Remember me
            </span>
            <a href="">Forgot Password?</a>
          </div>
        ) : null}
        <div login-page__form__submit>
          <button
            type="submit"
            className="login-page__form__submit-btn login-page__btn"
          >
            {isLogin ? "Log In " : "Sign Up"}
          </button>
        </div>
      </form>
      <div>
        Not a member? <a href="">Register</a>
      </div>
    </div>
  );
};

export default Login;
