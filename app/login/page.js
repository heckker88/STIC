"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function LoginPage() {
  const [showForm, setShowForm] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCircle, setShowCircle] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => setShowForm(true), 1200);
    return () => clearTimeout(timeout);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setShowCircle(true);
    setIsAnimating(true);
    setTimeout(() => router.push("/dashboard"), 1200);
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Background Fade */}
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 3 }}
      />

      {/* Circle Expansion on Login */}
      <AnimatePresence>
        {showCircle && (
          <motion.div
            className="fixed top-1/2 left-1/2 z-50 bg-cyan-500 rounded-full"
            initial={{ width: 0, height: 0, opacity: 1, x: "-50%", y: "-50%" }}
            animate={{
              width: "3000px",
              height: "3000px",
              opacity: 1,
              x: "-50%",
              y: "-50%",
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        )}
      </AnimatePresence>

      {/* Brackets */}
      <motion.div
        className="absolute left-[30%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 text-red-600 text-[18rem] font-bold leading-none"
        initial={{ x: "-100vw", rotate: -360 }}
        animate={{ x: 0, rotate: 0 }}
        transition={{ duration: 1 }}
      >
        {"{"}
      </motion.div>
      <motion.div
        className="absolute right-[30%] top-[50%] transform translate-x-1/2 -translate-y-1/2 text-purple-600 text-[18rem] font-bold leading-none"
        initial={{ x: "100vw", rotate: 360 }}
        animate={{ x: 0, rotate: 0 }}
        transition={{ duration: 1 }}
      >
        {"}"}
      </motion.div>

      {/* Flip Card Container */}
      {showForm && (
        <motion.div
          className="relative z-10 w-96 h-[420px] perspective"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
              isRegister ? "rotate-y-180" : ""
            }`}
          >
            {/* Login Form */}
            <div className="absolute inset-0 bg-black bg-opacity-70 border border-cyan-500 rounded-xl p-8 text-white shadow-lg backdrop-blur backface-hidden">
              <h2 className="text-3xl font-semibold text-cyan-400 mb-6 text-center">
                Welcome Back
              </h2>
              <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                <input
                  type="text"
                  placeholder="Username"
                  className="bg-black border border-cyan-500 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                />
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full bg-black border border-cyan-500 rounded px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                  />
                  <div
                    className="absolute right-3 top-3 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isAnimating}
                  className="mt-2 bg-cyan-500 text-black font-semibold py-2 rounded hover:bg-cyan-400 transition"
                >
                  Login
                </button>
              </form>
              <p className="mt-4 text-sm text-center">
                Don't have an account?{" "}
                <button
                  onClick={() => setIsRegister(true)}
                  className="text-cyan-300 hover:underline"
                >
                  Register here
                </button>
              </p>
            </div>

            {/* Register Form */}
            <div className="absolute inset-0 bg-black bg-opacity-70 border border-purple-500 rounded-xl p-8 text-white shadow-lg backdrop-blur transform rotate-y-180 backface-hidden">
              <h2 className="text-3xl font-semibold text-purple-400 mb-6 text-center">
                Register
              </h2>
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Username"
                  className="bg-black border border-purple-500 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <div className="relative">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full bg-black border border-purple-500 rounded px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                  <div
                    className="absolute right-3 top-3 cursor-pointer"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                  >
                    {showRegPassword ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </div>
                <input
                  type="password"
                  placeholder="Security Key"
                  className="bg-black border border-purple-500 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <button
                  type="submit"
                  className="mt-2 bg-purple-500 text-black font-semibold py-2 rounded hover:bg-purple-400 transition"
                >
                  Register
                </button>
              </form>
              <p className="mt-4 text-sm text-center">
                Already have an account?{" "}
                <button
                  onClick={() => setIsRegister(false)}
                  className="text-purple-300 hover:underline"
                >
                  Back to Login
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
