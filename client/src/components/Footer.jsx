import { Link } from "react-router-dom";
import { Github, Globe, Mail, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 mt-20 border-t border-slate-200/80">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="text-xl font-bold text-slate-900">imagify</span>
      </Link>

      <p className="text-xs sm:text-sm text-slate-500 text-center sm:flex-1 sm:border-l sm:border-slate-300 sm:pl-4 sm:ml-4 sm:text-left">
        © {new Date().getFullYear()} Imagify • Built by Umar Saad (BSE241062)
      </p>

      <div className="flex items-center gap-2.5">
        <a
          href="https://github.com/Umersaad3061/web_engineering_lab_project"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub Repository"
          className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-500 transition-colors"
        >
          <Github className="w-4 h-4" />
        </a>
        <Link
          to="/buy"
          aria-label="Pricing"
          className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-500 transition-colors"
        >
          <Globe className="w-4 h-4" />
        </Link>
        <a
          href="mailto:umersaad3061@gmail.com"
          aria-label="Contact Email"
          className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-500 transition-colors"
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
