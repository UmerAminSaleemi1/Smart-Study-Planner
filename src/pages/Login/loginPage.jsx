import { useState } from "react";

function LoginPage() {
  const [email, SetEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <div className="flex flex-col md:flex-row h-screen max-w-full">
      {/*split screen */}
      {/*left side */}
      <div className="flex-1 bg-green-100 text-black">
          
            <div className="flex-1 gap-2 text-black font-extrabold">
                    <h3>Study better,</h3>
                    <h3 >Achieve more</h3>
                    <h3>Plan Smarter</h3>
            </div>
       
        <p className="font-stretch-50%">AI powered Study planning </p>
        <p>that adapts to you</p>
      </div>

        {/*right side */}
      <div className="flex-1 bg-white text-slate-900 border-2 border-purple-600 p-8">
        <div className="flex-1 justify-items-center">
          <h2 className="font-black justify-evenly ">Welcome!</h2>
          <p>Login to continue </p>
        </div>

                    {/*Email Address */}
        <div className="flex flex-col gap-3 w-full max-w-sm">
          
          <label className="gap-3 text-xs font-bold text-slate-700 uppercase tracking-wider">
            {" "}
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-3 bg-white border border-slate-200 text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/*Password */}
        <div className="flex flex-col gap-3 w-full max-w-sm">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Password
          </label>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-3 bg-white border border-slate-200 text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-indigo-700"
            />
             
             {/* show/hide password button*/}
             <button
             type="button"
             onClick={() => setShowPassword(!showPassword)}
             className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
             >
             {showPassword ? 'Hide':'Show'}
             </button>
            
          </div>
        </div>

        <div>
          <p>
            Don't Have account? <h3 className="text-purple-700">Register</h3>{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
