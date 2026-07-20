import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { MyShop } from "../context/MyApp";

const Login = () => {
    const navigate=useNavigate()
     let {users}= useContext(MyShop)
     let {register,handleSubmit,formState:{errors},reset}= useForm()

     const formSubmit =(data)=>{

      
         const user =users.find((val)=>
          val.email === data.email && val.password === data.password

         )

         if(user)
         {
          localStorage.setItem("loggedInUser",JSON.stringify(user))
          navigate("/home")
         }else{
          alert("Invalid email or password")
          reset()
         }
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
            Welcome back! Login to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Email Address
            </label>

            <input
              {
                ...register("email",{
                  required:"Email is required"
                }
                )
              }
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-300">
                Password
              </label>

              <span className="text-sm text-blue-500 hover:text-blue-400 cursor-pointer">
                Forgot Password?
              </span>
            </div>

            <input
            {...register("password",{required:"Password is required"})}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="w-4 h-4 accent-blue-600"
            />

            <label className="text-sm text-slate-400">
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-slate-400 text-sm mt-6">
          Don't have an account?{" "}
          <span onClick={()=>{navigate("/register")}} className="text-blue-500 hover:text-blue-400 cursor-pointer">
            Register
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;