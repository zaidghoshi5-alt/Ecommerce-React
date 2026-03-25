


import React from 'react';
import logo from '../Assets/logo.png'; // adjust path as needed

const Register = ({ OpenLogin }) => {
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: handle real registration
//   };

  return (
    <div>
      <img src={logo} alt="Z‑Shop" className="h-8 w-auto" />
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

      <form >
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input type="text" placeholder="Enter Name" className="w-full p-2 px-3 border" required />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input type="email" placeholder="Enter Email" className="w-full p-2 px-3 border" required />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input type="password" placeholder="Enter Password" className="w-full p-2 px-3 border" required />
        </div>

        <div className="mb-4">
          <button type="submit" className="bg-red-500 w-full p-2 text-white hover:bg-red-600">
            Sign Up
          </button>
        </div>
      </form>

      <div className="text-center">
        <span className="text-gray-700">Already have an account? </span>
        <button type="button" className="text-blue-800 underline" onClick={OpenLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Register;
