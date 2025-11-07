"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ClipLoader } from 'react-spinners'
import Link from "next/link";
import { useRouter } from "next/navigation";

const AuthForm = ({ type }) => {
  const isSignup = type === "signup"; // Check if it's Signup or Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // ✅ Handle Signup/Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`/api/user/${isSignup ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(isSignup ? "Signup successful!" : "Login successful!");
        router.push(isSignup ? "/login" : "/udhari");
        if (!isSignup) {
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        }
      } else {
        toast.error(data.error || (isSignup ? "Signup failed." : "Login failed."));
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form onSubmit={handleSubmit} className="p-6 text-black bg-white rounded shadow-md w-80">
        <h2 className="text-xl font-bold mb-4 text-black">{isSignup ? "Signup" : "Login"}</h2>

        {/* Email Input */}
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 mb-3 border rounded"
        />

        {/* Password Input */}
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2 border rounded pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-2 flex items-center text-gray-600 hover:text-gray-800"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2 mt-2 rounded bg-blue-500 hover:bg-blue-600 text-white ${isLoading && "opacity-50 cursor-not-allowed"}`}
        >
          {isLoading ? <span className="flex items-center justify-center space-x-2">
            <ClipLoader color="#ffffff" size={15} /> {/* Spinner Animation */}
            <span>{isSignup ? "Signing up..." : "Logging in..."}</span>
          </span> : (isSignup ? "Signup" : "Login")}
        </button>

        {/* Toggle between Signup/Login */}
        <div className="text-center mt-4">
          {isSignup ? (
            <Link href="/login" className="text-blue-700 hover:underline">Already have an account? Login</Link>
          ) : (
            <Link href="/signup" className="text-blue-700 hover:underline">Don't have an account? Signup</Link>
          )}
        </div>
      </form>
    </div>
  );
};

export default AuthForm;
