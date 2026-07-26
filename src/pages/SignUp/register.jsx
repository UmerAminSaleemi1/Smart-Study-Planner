import { useState } from "react";
import { Link } from 'react-router-dom';
import { registerUser } from '../../api';

function RegisterPage() {

  const [name, setName]=useState("");
  const [dateofbirth,setDateofBirth]=useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail]=useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword]=useState("");

  const handleregister = async (e) =>{
    e.preventDefault();

    if(!name || !email || !password){
      alert("Please fill all required fields");
      return;
    }

    try {
      await registerUser(name, email, password);
      alert("Registration successful");
    } catch (err) {
      alert(err.message);
    }
  }
  

  
  return (
    
    <div className="w-screen h-screen bg-slate-100 flex items-center justify-center p-6">
      
    {/* 1. MAIN SPLIT PANEL CONTAINER (Floating Rectangle Card) */}
    <div className="w-full max-w-5xl h-200 bg-white rounded-3xl shadow-2xl border border-violet-900 overflow-hidden flex">
      
      {/* LEFT SIDE PANE: Balanced visual branding block */}
      <div className="flex-1 bg-violet-600 p-12 flex flex-col justify-between text-white">
        {/* Top Logo / App Name placeholder */}
        <div className="text-xl font-bold tracking-wider text-violet-200">
          Register
        </div>
        

        {/* Main Visual Typography Block - Nicely centered vertically */}
        <div className="space-y-3 my-auto">
          <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
            Study better,<br />
            Achieve more,<br />
            Plan Smarter.
          </h1>
          <p className="text-violet-200 text-lg font-light pt-2">
            AI-powered study planning that adapts to you.
          </p>
        </div>

        {/* Footer note inside left side */}
        <div className="text-xs text-violet-300">
          © 2026 Platform Inc. All rights reserved.
        </div>
      </div>

      {/* RIGHT SIDE PANE: Interactive authentication inputs */}
      <div className="flex-1 bg-white p-12 flex flex-col justify-between overflow-y-auto">
       
      
       
        
        {/* Header Title Block */}
        <div className="space-y-1 ">
         
        <p className="text-sm text-slate-950 font-bold justify-start">Fill all fields with <span className="text-red-600 font-bold"> *</span> mark</p>
        </div>
 
        {/* Core Input Form Block */}
        <form onSubmit={handleregister} className="space-y-5 max-w-sm w-full mx-auto">
          
          {/* Email Input Field Group */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Date of Birth <span className="text-red-500 font-bold">*</span>
            </label>
            <input
              type="date"
              value={dateofbirth}
              onChange={(e) => setDateofBirth(e.target.value)}
              
              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
            />

          </div>


          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Email <span className="text-red-500 font-bold">*</span>
            </label>
            <input
              type="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@abc.com"
              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
            />
          </div>
          <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Confirm Email <span className="text-red-500 font-bold">*</span>
            </label>
            <input
              type="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Rewrite your Email"
              className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
            />

          </div>

          {/* Password Input Field Group */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Password
            </label>
            <div className="relative w-full">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-3 pr-12 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
              />
              
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative w-full">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-3 pr-12 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
              />
              
            </div>
          </div>

          {/* Remember & Forgot Password Link row */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded text-violet-600 focus:ring-violet-500 border-slate-300" 
              />
              <span>Accept terms and conditons</span>
            </label>
          
          </div>

          {/* Primary Action Button */}
          <button className="w-full h-11 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl shadow-md transition-colors flex items-center justify-center text-sm mt-2">
            Register
          </button>
        </form>

        {/* Section Divider Block */}
        <div className="flex items-center w-full max-w-sm mx-auto">
          <div className="grow border-t border-slate-200"></div>
          <p className="text-sm text-slate-950 font-bold">Or Register with</p>
          <div className="grow border-t border-slate-200"></div>
        </div>

       {/* Social Auth Grid Box */}
      <div className="grid grid-cols-2 gap-3 max-w-sm w-full mx-auto">
          <button className="flex items-center justify-center py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Google
          </button>
          <button className="flex items-center justify-center py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            GitHub
          </button>
        </div>
       

        {/* Bottom Redirect Link Footer */}
        <div className="text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-600 font-bold hover:underline inline-block ml-1">
              Log In
            </Link>
          </div>

      </div>
    </div>

  </div>
);
  }
export default RegisterPage;