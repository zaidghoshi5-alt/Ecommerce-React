

import React from 'react';
import logo from '../Assets/logo.png'; // adjust path if needed

const Login = ({ OpenSingUp }) => {
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // TODO: handle actual login
  // };

  return (
    <div>
      <img src={logo} alt="Z‑Shop" className="h-8 w-auto" />
      <h2 className="text-2xl font-bold mb-4">Login</h2>

      <form >
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-2 px-3 border"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-2 px-3 border"
            required
          />
        </div>

        <div className="mb-4 flex justify-between items-center">
          <label className="inline-flex items-center">
            <input type="checkbox" />
            <span className="ml-2 text-gray-700">Remember me</span>
          </label>
          <button type="button" className="text-red-600">Forgot Password?</button>
        </div>

        <div className="mb-4">
          <button
            type="submit"
            className="bg-red-500 w-full p-2 text-white hover:bg-red-600"
          >
            Login
          </button>
        </div>
      </form>

      <div className="text-center">
        <span className="text-gray-700">Don't have an account? </span>
        <button
          type="button"
          className="text-blue-800 underline"
          onClick={OpenSingUp}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Login;
