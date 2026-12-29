import { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Sparkles, User, Zap } from "lucide-react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { user, setShowLogin, logout, credit } = useContext(AppContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <header className="flex items-center justify-between py-4">
      <Link
        to="/"
        className="flex items-center gap-2.5 group focus:outline-none"
        aria-label="Imagify Home"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="text-2xl font-bold tracking-tight text-slate-900">
          imagify
        </span>
      </Link>

      <nav className="flex items-center gap-3 sm:gap-5">
        {user ? (
          <>
            <button
              onClick={() => navigate("/buy")}
              className="flex items-center gap-2 bg-blue-100/90 hover:bg-blue-200/80 px-4 sm:px-5 py-2 rounded-full text-slate-700 text-xs sm:text-sm font-medium transition-all hover:scale-[1.03]"
            >
              <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />
              <span>Credits left: {credit}</span>
            </button>

            <p className="hidden sm:block text-slate-600 text-sm">
              Hi, <span className="font-medium text-slate-800">{user.name}</span>
            </p>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                aria-label="Account menu"
              >
                <User className="w-4 h-4" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-12 z-30 w-44 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 text-sm">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="font-medium text-slate-800 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/result");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Generate Image
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/buy");
                    }}
                    className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Buy Credits
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2 text-left px-4 py-2 text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/buy")}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              onClick={() => setShowLogin(true)}
              className="bg-zinc-900 hover:bg-zinc-800 text-white px-6 sm:px-8 py-2 text-sm font-medium rounded-full transition-all shadow-sm hover:shadow-md"
            >
              Login
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
