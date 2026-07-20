import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { MyShop } from "../context/MyApp";

const Register = () => {
    let{setUsers}= useContext(MyShop)
    const navigate=useNavigate()
    const {register,handleSubmit,reset,formState:{errors},watch}= useForm({
        mode:"onChange"
    })


    const password = watch("password");

    function formSubmit(data) {

     const { ...userData}  =data;
       
  setUsers((prevUsers) => {
    const updatedUsers = [
      ...prevUsers.filter((user) => user !== null),
      data,
    ];

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    return updatedUsers;
  });

  localStorage.setItem("loggedInUser",JSON.stringify(userData))
   alert("User registered successfully");
  reset();
  navigate("/home")
}
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Sky <span className="text-blue-500">Mart</span>
          </h1>

          <p className="text-slate-400 mt-2">
            Create your account and start shopping
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Full Name
            </label>

            <input
            {...register("name",{
                required:"Name is required"

            })}
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Email Address
            </label>

            <input
            {...register("email",{
                required:"Email is required",
                pattern:{
                  value: /^\S+@\S+$/i,
                  message: "Enter a valid email",
                }
            })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Password
            </label>

            <input
            {...register("password",{
                required:"Password is required",
                minLength:{
                  value:6,
                  message:"Password must be at least 6 characters"
                }
            })}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Confirm Password
            </label>

            <input
             {...register("confirmPassword", {
                required: "Please confirm your password",

                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              type="password"
              placeholder="Confirm your password"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?{" "}
          <span onClick={()=>{
            navigate("/login")
          }} className="text-blue-500 hover:text-blue-400 cursor-pointer">
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Register;