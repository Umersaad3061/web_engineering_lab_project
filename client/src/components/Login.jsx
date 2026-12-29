import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, Mail, User, X } from "lucide-react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const [state, setState] = useState("Login");
  const { setShowLogin, backendUrl, setToken, setUser, setCredit } =
    useContext(AppContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (state === "Sign Up" && name.trim().length < 2) {
      toast.error("Please enter your full name (at least 2 characters).");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        state === "Login" ? "/api/user/login" : "/api/user/register";
      const payload =
        state === "Login"
          ? { email: email.trim(), password }
          : { name: name.trim(), email: email.trim(), password };

      const { data } = await axios.post(`${backendUrl}${endpoint}`, payload);

      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        if (typeof data.credits === "number") {
          setCredit(data.credits);
        }
        localStorage.setItem("token", data.token);
        setShowLogin(false);
        toast.success(
          state === "Login"
            ? `Welcome back, ${data.user.name}!`
            : "Account created! You received 5 free credits."
        );
      } else {
        toast.error(data.message || "Authentication failed.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to connect to the server."
      );
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowLogin(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [setShowLogin]);

  return (
    <div
      className="fixed inset-0 z-50 backdrop-blur-sm bg-black/40 flex justify-center items-center p-4"
      onClick={() => setShowLogin(false)}
    >
      <motion.form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-sm bg-white p-8 sm:p-10 rounded-2xl text-slate-600 shadow-2xl border border-slate-100"
      >
        <button
          type="button"
          onClick={() => setShowLogin(false)}
          className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close login modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h1 className="text-center text-2xl text-slate-900 font-semibold">
          {state}
        </h1>
        <p className="text-sm text-center mt-1 text-slate-500">
          {state === "Login"
            ? "Welcome back! Please sign in to continue"
            : "Create your account and get 5 free credits"}
        </p>

        {state !== "Login" && (
          <div className="border border-slate-200 focus-within:border-blue-500 px-4 py-2.5 flex items-center gap-2.5 rounded-full mt-6 transition-colors">
            <User className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              className="outline-none text-sm w-full text-slate-800"
              placeholder="Full Name"
              required
            />
          </div>
        )}

        <div className="border border-slate-200 focus-within:border-blue-500 px-4 py-2.5 flex items-center gap-2.5 rounded-full mt-4 transition-colors">
          <Mail className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            className="outline-none text-sm w-full text-slate-800"
            placeholder="Email Address"
            required
          />
        </div>

        <div className="border border-slate-200 focus-within:border-blue-500 px-4 py-2.5 flex items-center gap-2.5 rounded-full mt-4 transition-colors">
          <Lock className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type={showPassword ? "text" : "password"}
            className="outline-none text-sm w-full text-slate-800"
            placeholder="Password (min. 6 chars)"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Toggle password visibility"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 w-full text-white py-2.5 rounded-full font-medium flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {state === "Login" ? "Sign In" : "Create Account"}
        </button>

        {state === "Login" ? (
          <p className="mt-5 text-center text-sm">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              className="text-blue-600 hover:underline font-medium"
              onClick={() => setState("Sign Up")}
            >
              Sign up
            </button>
          </p>
        ) : (
          <p className="mt-5 text-center text-sm">
            Already have an account?{" "}
            <button
              type="button"
              className="text-blue-600 hover:underline font-medium"
              onClick={() => setState("Login")}
            >
              Login
            </button>
          </p>
        )}
      </motion.form>
    </div>
  );
};

export default Login;
