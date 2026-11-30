import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Finebank Login / Signup / Forgot Password screen matching Figma frames 101, 102, 103.
 * Shown when the user clicks Logout and allows instant sign back into the dashboard.
 */
export default function AuthModal({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('tanzir.rahman@email.com');
  const [name, setName] = useState('Tanzir Rahman');
  const [password, setPassword] = useState('••••••••••••');
  const [resetSent, setResetSent] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }, cardRef);

    return () => ctx.revert();
  }, [mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setResetSent(true);
      return;
    }
    onAuthenticated();
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] flex items-center justify-center p-6">
      <div ref={cardRef} className="w-full max-w-[380px]">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2.5 text-[28px] tracking-tight text-[#299D91]">
            <span className="w-9 h-9 rounded-lg bg-[#299D91] flex items-center justify-center shrink-0 shadow-xs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-white"
                aria-hidden="true"
              >
                <path
                  d="M12 3L3 7.5L12 12L21 7.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 12L12 16.5L21 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 16.5L12 21L21 16.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>
              <span className="font-extrabold">batch</span>
              <span className="font-normal">18</span>
            </span>
          </div>
          {mode === 'signup' && (
            <h1 className="text-xl font-bold text-[#191919] mt-4">Create an account</h1>
          )}
          {mode === 'forgot' && (
            <div className="mt-4">
              <h1 className="text-xl font-bold text-[#191919]">Forgot Password?</h1>
              <p className="text-xs text-[#878787] mt-1.5">
                Enter your email address to get the password reset link.
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-[#191919] mb-1.5">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-4 rounded-md bg-white border border-[#DCDFE4] text-sm text-[#191919] focus:outline-none focus:border-[#299D91]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#191919] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@example.com"
              className="w-full h-11 px-4 rounded-md bg-white border border-[#DCDFE4] text-sm text-[#191919] focus:outline-none focus:border-[#299D91]"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-[#191919]">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => {
                      setResetSent(false);
                      setMode('forgot');
                    }}
                    className="text-xs font-medium text-[#299D91] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 pl-4 pr-10 rounded-md bg-white border border-[#DCDFE4] text-sm text-[#191919] focus:outline-none focus:border-[#299D91]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#878787] hover:text-[#191919] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === 'login' && (
            <label className="flex items-center gap-2 text-xs text-[#525256] cursor-pointer select-none">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded accent-[#299D91] cursor-pointer"
              />
              <span>Keep me signed in</span>
            </label>
          )}

          {resetSent && mode === 'forgot' && (
            <p className="text-xs font-medium text-[#299D91] text-center">
              Reset link dispatched to {email}.
            </p>
          )}

          <button
            type="submit"
            className="w-full h-11 rounded-md bg-[#299D91] hover:bg-[#218379] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {mode === 'login' && 'Login'}
            {mode === 'signup' && 'Sign up'}
            {mode === 'forgot' && 'Password Reset'}
          </button>
        </form>

        {mode !== 'forgot' ? (
          <>
            <div className="flex items-center gap-3 my-5">
              <div className="h-px flex-1 bg-[#E0E2E7]" />
              <span className="text-xs text-[#9F9F9F]">
                {mode === 'login' ? 'or sign in with' : 'or sign up with'}
              </span>
              <div className="h-px flex-1 bg-[#E0E2E7]" />
            </div>

            <button
              type="button"
              onClick={onAuthenticated}
              className="w-full h-11 rounded-md bg-[#E4E7EB] hover:bg-[#D8DCE2] text-[#525256] text-sm font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <span className="font-bold text-[#4285F4]">G</span>
              <span>Continue with Google</span>
            </button>

            <p className="text-center text-xs text-[#878787] mt-6">
              {mode === 'login' ? (
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="font-semibold text-[#299D91] hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-semibold text-[#299D91] hover:underline cursor-pointer"
                  >
                    Sign in here
                  </button>
                </>
              )}
            </p>
          </>
        ) : (
          <p className="text-center mt-6">
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-xs font-semibold text-[#878787] hover:text-[#191919] cursor-pointer"
            >
              Back to login
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
