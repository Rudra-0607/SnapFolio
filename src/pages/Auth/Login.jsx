import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, provider } from '../../firebase';
import { toast, Toaster } from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check email verification for Google (optional, Google accounts are usually verified)
      if (!user.emailVerified) {
        toast.error('Please verify your email before signing in.');
        await auth.signOut();
        return;
      }

      console.log('Google Sign-In Success:', user);
      toast.success('Signed in successfully!');
      navigate('/home');
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      toast.error('Google Sign-In failed. Please try again.');
    }
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please fill out all fields.');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        toast.error('Please verify your email before signing in.');
        await auth.signOut();
        return;
      }

      toast.success('Signed in successfully!');
      navigate('/home');
    } catch (error) {
      console.error('Email Sign-In Error:', error);
      toast.error('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8 font">
        <div className="max-w-md w-full space-y-8 bg-white backdrop-blur-lg p-10 px-6 rounded-xl shadow-lg border border-gray-200">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Sign in to <span className="text-orange-500 font-extrabold">SnapFolio</span>
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Or{' '}
              <a
                href="#"
                className="font-medium text-orange-600 hover:text-orange-500"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/signup');
                }}
              >
                create an account
              </a>
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleEmailSignIn}>
            <div className="rounded-md shadow-sm space-y-4">
              <div>
                <label htmlFor="email-address" className="sr-only">Email address</label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                  placeholder="Email address"
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="text-sm">
                <a
                  href=""
                  className="font-medium text-orange-600 hover:text-orange-500"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/resetpassword');
                  }}
                >
                  Forgot your password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200 text-xl"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="group relative w-full flex justify-center items-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200"
            >
              <svg
                className="w-5 h-5 mr-2"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.24 10.29c-.35-.22-.6-.6-.7-.98l-.01-.02c-.17-.4-.26-.82-.26-1.29c0-1.87 1.28-3.23 3.03-3.23c.96 0 1.77.42 2.33 1.09l.01.01l1.54-1.54c-.9-1.02-2.17-1.65-3.87-1.65c-2.9 0-5.18 2.08-5.18 5.18c0 3.1 2.28 5.18 5.18 5.18c2.14 0 3.9-.92 4.88-2.58l.01-.01c.14-.23.2-.48.2-.74c0-.26-.06-.51-.2-.74l-.01-.01c-.14-.23-.3-.43-.5-.6l-.01-.01c-.2-.17-.4-.3-.6-.4l-.01-.01c-.2-.1-.4-.18-.6-.24l-.01-.01c-.2-.05-.4-.08-.6-.08c-.7 0-1.28.2-1.77.6l-.01.01z"
                  fill="#4285F4"
                />
              </svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
