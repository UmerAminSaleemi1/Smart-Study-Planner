import { useState } from "react";
import { Link } from 'react-router-dom';
import { loginUser } from '../../api';


function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handlelogin = async (e) =>{
    e.preventDefault();

    if(!email || !password){
        alert("Email address or password is incorrect")
        return;
    }

    try {
      const data = await loginUser(email, password);
      alert(`Welcome back, ${data.name}!`);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="w-screen h-screen bg-slate-100 flex items-center justify-center p-6">
      
      {/* floating rectangle */}
      <div className="w-full max-w-5xl h-150 bg-white rounded-3xl shadow-2xl border border-violet-900 overflow-hidden flex">
        
        {/* LEFT SIDE PANE: Balanced visual branding block */}
        <div className="flex-1 bg-violet-600 p-12 flex flex-col justify-between text-white">
          {/* Top Logo / App Name placeholder */}
          <div className="text-xl font-bold tracking-wider text-violet-200">
            AI Study Planner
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
          <div className="text-center space-y-1">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back!</h2>
            <p className="text-sm text-slate-500">Login to continue your journey</p>
          </div>

          {/* Core Input Form Block */}
          <form onSubmit={handlelogin} className="space-y-5 max-w-sm w-full mx-auto">
            
            {/* Email Input Field Group */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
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
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3 pr-12 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-violet-600 transition-colors"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

           
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded text-violet-600 focus:ring-violet-500 border-slate-300" 
                />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="font-semibold text-violet-600 hover:text-violet-800 hover:underline">
                Forgot password?
              </a>
            </div>

            {/*Action Button */}
            <button className="w-full h-11 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl shadow-md transition-colors flex items-center justify-center text-sm mt-2">
              Login
            </button>
          </form>

          
          <div className="flex items-center w-full max-w-sm mx-auto">
            <div className="grow border-t border-slate-200"></div>
            <span className="shrink mx-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              or continue with
            </span>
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
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-violet-600 font-bold hover:underline inline-block ml-1">
                      Register
                </Link>
            </div>

        </div>
      </div>

    </div>
  );
}

export default LoginPage;