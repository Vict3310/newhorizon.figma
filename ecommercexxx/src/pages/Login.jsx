import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: signInError } = await signIn(email, password);
      
      if (signInError) {
        throw signInError;
      }
      
      // Navigate to home page on successful login
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen pt-24 pb-12 w-full max-w-[1440px] mx-auto overflow-hidden">
      {/* Left side Image - Hidden on very small screens */}
      <div className="hidden md:flex flex-1 items-center justify-end pr-8">
        <div className="bg-[#CBE4E8] w-full max-w-[805px] h-full max-h-[781px] rounded-r-sm flex items-center justify-center relative overflow-hidden">
             {/* Using a placeholder image that matches the style */}
             <img 
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop" 
              alt="Shopping Cart and Phone" 
              className="object-cover w-full h-full mix-blend-multiply opacity-90"
            />
        </div>
      </div>

      {/* Right side Form */}
      <div className="flex-1 flex flex-col justify-center items-center md:items-start md:pl-[129px] px-4">
        <div className="w-full max-w-[371px]">
          <h1 className="font-inter font-medium text-[36px] leading-[30px] tracking-[0.04em] mb-6 text-black">
            Log in to Exclusive
          </h1>
          <p className="font-poppins font-normal text-[16px] leading-[24px] mb-12 text-black">
            Enter your details below
          </p>

          {error && <div className="text-red-500 mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <input
              type="email"
              placeholder="Email or Phone Number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-b border-black/50 pb-2 bg-transparent outline-none font-poppins font-normal text-[16px] leading-[24px] placeholder:text-black/50"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border-b border-black/50 pb-2 bg-transparent outline-none font-poppins font-normal text-[16px] leading-[24px] placeholder:text-black/50"
            />

            <div className="flex flex-row items-center justify-between mt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-[143px] h-[56px] bg-[#DB4444] text-white rounded-[4px] font-poppins font-medium text-[16px] leading-[24px] transition-colors hover:bg-red-600 disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Log In'}
              </button>
              
              <button
                type="button"
                className="text-[#DB4444] font-poppins font-normal text-[16px] leading-[24px] hover:underline"
              >
                Forget Password?
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
