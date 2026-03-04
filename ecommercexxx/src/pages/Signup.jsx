import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: signUpError } = await signUp(email, password);
      
      if (signUpError) {
        throw signUpError;
      }

      // Supabase handles the profile creation via our database trigger,
      // but if we needed to pass metadata during signup we could have done:
      // await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      // For simplicity, we just navigate to login or home after successful signup.
      navigate('/login');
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
            {/* In a real scenario, this would be an exact image. We use a placeholder matching the style */}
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
            Create an account
          </h1>
          <p className="font-poppins font-normal text-[16px] leading-[24px] mb-12 text-black">
            Enter your details below
          </p>

          {error && <div className="text-red-500 mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border-b border-black/50 pb-2 bg-transparent outline-none font-poppins font-normal text-[16px] leading-[24px] placeholder:text-black/50"
            />
            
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

            <div className="flex flex-col gap-4 mt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full h-[56px] bg-[#DB4444] text-white rounded-[4px] font-poppins font-medium text-[16px] leading-[24px] transition-colors hover:bg-red-600 disabled:opacity-50"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
              
              <button
                type="button"
                className="w-full h-[56px] bg-transparent border border-black/40 rounded-[4px] font-poppins font-normal text-[16px] leading-[24px] flex items-center justify-center gap-4 transition-colors hover:bg-gray-50 flex-row"
              >
                <img src="https://ucarecdn.com/11267b2d-1144-48ff-98a4-0cd3f10efbee/googlesymbol.png" alt="Google Logo" className="w-[24px] h-[24px]" />
                Sign up with Google
              </button>
            </div>
          </form>

          <div className="mt-8 flex items-center justify-center gap-4 font-poppins font-normal text-[16px] leading-[24px]">
            <span className="text-black/70">Already have account?</span>
            <Link to="/login" className="text-black border-b border-black/50 hover:border-black transition-colors font-medium">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
