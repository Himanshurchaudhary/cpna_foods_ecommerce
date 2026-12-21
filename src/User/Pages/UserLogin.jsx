import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff, ChevronDown, CheckCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL;

const DEFAULT_COUNTRY = 'UAE';
const COUNTRY_FLAGS = { UAE: '🇦🇪' };
const COUNTRY_DIAL_CODES = { UAE: '+971' };
const COUNTRIES = ['UAE'];

// Formats a UAE mobile number as: 05X XXX XXXX (max 10 digits, keeps the leading 0)
// The backend normalizes it to 971XXXXXXXXX
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length > 6) return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  if (digits.length > 3) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return digits;
}

// Shared helper: logs in with identifier + password and stores the session.
// Returns { ok, data } so callers can decide what to show on failure.
async function loginRequest(identifier, password) {
  const res = await fetch(`${API_URL}/api/user/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier, password }),
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem('userToken', data.token);
    localStorage.setItem('userInfo', JSON.stringify(data.user));
  }
  return { ok: res.ok, data };
}

// ── Login Success Popup ───────────────────────────────
// Shown inside the modal after a successful login.
// Calls onContinue automatically after 2 seconds, or when the user clicks the button.
const LoginSuccessPopup = ({ userName, onContinue }) => {
  useEffect(() => {
    const timer = setTimeout(() => onContinue(), 2000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center py-6">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
        <CheckCircle size={36} className="text-green-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">You are logged in</h2>
      {userName && (
        <p className="text-gray-500 text-sm mb-6">Welcome back, {userName}!</p>
      )}
      <button
        onClick={onContinue}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-full text-sm transition-colors duration-200"
      >
        Continue
      </button>
    </div>
  );
};

// ── Login Form ────────────────────────────────────────
const LoginForm = ({ onSwitch, onClose, onLoginSuccess, successMessage = '' }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forgot password state
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!identifier.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const { ok, data } = await loginRequest(identifier.trim(), password);
      if (!ok) {
        setError(data.message || 'Login failed. Please try again.');
        return;
      }
      onLoginSuccess(data.token, data.user);
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  // Sends a password reset link to the entered email
  const handleForgot = async () => {
    if (!forgotEmail.trim()) return;
    setForgotLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/user/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail.trim() }),
      });
      const data = await res.json();
      setForgotMsg(data.message);
    } catch {
      setForgotMsg('Unable to connect. Please try again.');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <>
      {forgotMode ? (
        // ── Forgot Password UI ──
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Forgot Password?</h2>
          <p className="text-gray-500 text-sm mb-5">Enter your email and we'll send a reset link.</p>

          {forgotMsg ? (
            <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-4">
              {forgotMsg}
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                />
              </div>
              <button
                onClick={handleForgot}
                disabled={forgotLoading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white font-semibold py-3 rounded-full text-sm transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {forgotLoading && (
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                )}
                {forgotLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </>
          )}

          <button
            onClick={() => { setForgotMode(false); setForgotEmail(''); setForgotMsg(''); }}
            className="mt-4 text-sm text-gray-500 hover:text-green-600 block text-center w-full transition"
          >
            ← Back to Login
          </button>
        </div>
      ) : (
        // ── Normal Login UI ──
        <>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Welcome!</h2>
            <p className="text-gray-500 mt-1 text-sm">Please Login to continue</p>
          </div>

          {successMessage && (
            <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
              {successMessage}
            </div>
          )}

          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email / Phone Number
            </label>
            <input
              type="text"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="user@example.com or 050 123 4567"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>

          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPass(p => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end mb-6">
            <button
              onClick={() => setForgotMode(true)}
              className="text-sm text-gray-600 hover:text-green-600 transition"
            >
              Forgot Password?
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white font-semibold py-3 rounded-full text-sm transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {loading && (
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            )}
            {loading ? 'Logging in...' : 'Log in'}
          </button>

          <p className="text-center text-sm text-gray-600 mt-5">
            Don't have an account?{' '}
            <button onClick={onSwitch} className="text-green-500 font-semibold hover:underline">
              Sign Up
            </button>
          </p>
        </>
      )}
    </>
  );
};

// ── Signup Form ───────────────────────────────────────
const SignupForm = ({ onSwitch, onClose, onLoginSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    // Basic client-side validation
    if (!fullName.trim() || !country || !phone.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      // 1. Register the account
      const trimmedEmail = email.trim();
      const res = await fetch(`${API_URL}/api/user/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          country,
          // Backend normalizes the phone number, so we only send digits
          phone: phone.replace(/\D/g, ''),
          email: trimmedEmail,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Registration failed. Please try again.');
        return;
      }

      // 2. Log the user in automatically with the same credentials
      setSuccess('Account created successfully! Logging you in...');
      const login = await loginRequest(trimmedEmail, password);

      if (login.ok) {
        onLoginSuccess(login.data.token, login.data.user);
      } else {
        // Auto-login failed: send the user to the login form with a message
        setSuccess('');
        setTimeout(() => onSwitch('Account created successfully! Please log in.'), 1500);
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome!</h2>
        <p className="text-gray-500 mt-1 text-sm">Create your account</p>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
          {success}
        </div>
      )}

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          placeholder="Enter full name"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
        <div className="relative">
          <select
            value={country}
            onChange={e => setCountry(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition bg-white"
          >
            {COUNTRIES.map(c => (
              <option key={c} value={c}>{COUNTRY_FLAGS[c]} {c}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
        <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent transition">
          <span className="bg-gray-50 border-r border-gray-300 px-3 py-3 text-sm text-gray-600 font-medium flex items-center">
            {COUNTRY_DIAL_CODES[country]}
          </span>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(formatPhone(e.target.value))}
            placeholder="050 123 4567"
            className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-white"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter email address"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
        <div className="relative">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPass(p => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-500 mb-4">
        By clicking the 'Sign up' button, you agree with our{' '}
        <a href="#" className="text-green-500 hover:underline">Terms & Conditions</a>
        {' '}and{' '}
        <a href="#" className="text-green-500 hover:underline">Privacy Policy</a>
      </p>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white font-semibold py-3 rounded-full text-sm transition-colors duration-200 flex items-center justify-center gap-2"
      >
        {loading && (
          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        )}
        {loading ? 'Creating account...' : 'Sign up'}
      </button>

      <p className="text-center text-sm text-gray-600 mt-5">
        Already have an account?{' '}
        <button onClick={() => onSwitch()} className="text-green-500 font-semibold hover:underline">
          Log in
        </button>
      </p>
    </>
  );
};

// ── Main AuthModal ────────────────────────────────────
const AuthModal = ({ mode = 'login', onClose, onLoginSuccess }) => {
  const [currentMode, setCurrentMode] = useState(mode);
  const [loginMessage, setLoginMessage] = useState('');
  // Holds the logged-in session while the success popup is shown
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Lock background scroll while the modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  // Switches between login and signup. An optional message is shown on the login form.
  const switchToLogin = (message = '') => {
    setLoginMessage(message);
    setCurrentMode('login');
  };

  // Called by both login and signup (auto-login).
  // Shows the success popup first; the parent is notified when the user continues.
  const handleLoginSuccess = (token, user) => {
    setLoggedInUser({ token, user });
  };

  const handleContinue = () => {
    if (loggedInUser) {
      onLoginSuccess(loggedInUser.token, loggedInUser.user);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition z-10"
        >
          <X size={16} />
        </button>

        <div className="p-8">
          {loggedInUser ? (
            <LoginSuccessPopup
              userName={loggedInUser.user?.fullName || loggedInUser.user?.name}
              onContinue={handleContinue}
            />
          ) : currentMode === 'login' ? (
            <LoginForm
              onSwitch={() => setCurrentMode('signup')}
              onClose={onClose}
              onLoginSuccess={handleLoginSuccess}
              successMessage={loginMessage}
            />
          ) : (
            <SignupForm
              onSwitch={switchToLogin}
              onClose={onClose}
              onLoginSuccess={handleLoginSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;