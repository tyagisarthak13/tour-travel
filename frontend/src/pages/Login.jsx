import React, { useState } from "react";
import { toast } from "react-toastify";

/**
 * Frontend-only Login/Register page
 * - orange + white theme
 * - no backend calls
 * - stores user in localStorage on register
 * - validates login against stored user
 */

const LoginPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password || (!isLogin && !name)) {
      toast.error("All fields are required!");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // Frontend-only login: check localStorage
        const stored = JSON.parse(localStorage.getItem("user") || "null");

        if (!stored) {
          toast.error("No registered account found. Please register first.");
          setLoading(false);
          return;
        }

        if (stored.email !== email || stored.password !== password) {
          toast.error("Invalid email or password.");
          setLoading(false);
          return;
        }

        // Successful login (frontend-only)
        toast.success("Logged in successfully!");
        // Optionally store a flag
        localStorage.setItem("isLoggedIn", "true");
        // Reset form if you like
        setPassword("");
      } else {
        // Frontend-only register: save to localStorage
        const newUser = { name, email, password };
        localStorage.setItem("user", JSON.stringify(newUser));
        toast.success("Registered successfully! Please login.");
        setIsLogin(true);
        setPassword("");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white via-orange-50 to-orange-100 px-4">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-8">
        <span className="text-orange-600">IMTC </span>
        <span className="text-gray-800">Tour & Travel</span>
      </h1>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-orange-100 overflow-hidden">
        <div className="px-8 py-6 bg-gradient-to-r from-orange-50 to-white border-b border-orange-100">
          <h2 className="text-2xl font-semibold text-gray-800">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {isLogin
              ? "Sign in to continue to IMTC Tour & Travel."
              : "Register to start planning your trips."}
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="px-8 py-6 space-y-4">
          {!isLogin && (
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Write your email"
              className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold shadow hover:from-orange-500 hover:to-orange-700 disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? isLogin
                ? "Signing in..."
                : "Creating..."
              : isLogin
              ? "Login"
              : "Register"}
          </button>
        </form>

        <div className="px-8 py-4 bg-orange-50 border-t border-orange-100 text-center">
          {isLogin ? (
            <p className="text-sm text-gray-700">
              Don't have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-orange-600 font-medium hover:underline cursor-pointer"
              >
                Register
              </button>
            </p>
          ) : (
            <p className="text-sm text-gray-700">
              Already registered?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-orange-600 font-medium hover:underline cursor-pointer"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
