import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 mb-5">
        <Compass className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-semibold text-slate-900">404</h1>
      <p className="text-slate-500 mt-2 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-7 py-2.5 rounded-full text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
