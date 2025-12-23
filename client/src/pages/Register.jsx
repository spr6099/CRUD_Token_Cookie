import React, { useState } from "react";
import { registerUser } from "../services/authServices";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const HadndleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.rePassword) {
      alert("Password does not match");
      return;
    }

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };

      await registerUser(payload);
      alert("Account created!");

      setFormData({
        name: "",
        email: "",
        password: "",
        rePassword: "",
      });
      navigate("/");
    } catch (error) {
      alert(error.message || "Failed to register");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={HadndleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded-lg shadow-md space-y-4"
      >
        <h2 className="text-center text-2xl font-semibold text-gray-800">
          Register
        </h2>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="border border-gray-300 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="border border-gray-300 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Re-Password</label>
          <input
            type="password"
            placeholder="Re-enter your password"
            className="border border-gray-300 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="rePassword"
            value={formData.rePassword}
            onChange={handleChange}
            required
          />
        </div>

        <p className="text-sm text-center text-gray-600">
          Already registered?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md
                     hover:bg-green-700 transition"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Register;
