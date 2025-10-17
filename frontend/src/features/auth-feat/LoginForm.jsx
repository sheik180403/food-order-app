import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { AuthError } from "../../components/AuthError";
import useValid from "../../hooks/useValid";
import { emailIsValid, isPasswordValid } from "./validation";
import { login } from "./authServices";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authAction } from "./authSlice";

function LoginForm() {
  const [email, setEmail, emailBlur, emailCondition] = useValid(
    "",
    emailIsValid
  );
  const [password, setPassword, passwordBlur, passwordContion] = useValid(
    "",
    isPasswordValid
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [error, setError] = useState({
    status: false,
    msg: "",
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if ((email, password == "")) {
        const err = new Error("please enter email and password");
        throw err;
      }

      console.log(email, password);
      const res = await login({
        email,
        password,
      });

      dispatch(authAction.changeEmail(email));

      navigate(`/auth?email-verification=true&userId=${res.userId}`);
    } catch (error) {
      // console.log(error.message);
      setError({
        status: true,
        msg: error.message,
      });
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-amber-800 mb-6 text-center">
            Sign In
          </h2>

          <form className="space-y-6" onSubmit={onSubmit}>
            {error.status && <AuthError msg={error.msg} />}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-amber-700 mb-1"
              >
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-amber-500 text-l"
                  />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={setEmail}
                  onBlur={emailBlur}
                  className="block w-full pl-10 pr-3 py-3 border outline-none border-amber-200 rounded-lg focus:ring-1 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 transition duration-200"
                  placeholder="your@email.com"
                />
              </div>
              <p className="text-red-500 text-[14px] pt-1 ps-1">
                {emailCondition && "please enter a email"}
              </p>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-amber-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="text-amber-500 text-l"
                  />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={setPassword}
                  onBlur={passwordBlur}
                  className="block w-full pl-10 pr-3 py-3 outline-none border border-amber-200 rounded-lg focus:ring-1 focus:ring-amber-500 focus:border-amber-500 bg-amber-50 transition duration-200"
                  placeholder="••••••••"
                />
              </div>
              <p className="text-red-500 text-[14px] pt-1 ps-1">
                {passwordContion && "please enter a password"}
              </p>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-amber-300 rounded"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-amber-700"
              >
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition duration-200"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="#"
              className="text-sm text-amber-600 hover:text-amber-800 transition duration-200"
            >
              Forgot your password?
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-100 to-pink-100 py-4 px-8 flex justify-between items-center">
          <div className="flex space-x-1">
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-pink-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-300"></div>
          </div>
          <p className="text-xs text-amber-700">Sweet treats await inside!</p>
        </div>
      </div>
    </>
  );
}

export default LoginForm;
