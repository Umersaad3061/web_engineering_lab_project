import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Download,
  History,
  RefreshCw,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { sampleImages, samplePrompts, stylePresets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Result = () => {
  const location = useLocation();
  const { generateImage, history, deleteHistoryImage, user, setShowLogin } =
    useContext(AppContext);

  const [image, setImage] = useState(sampleImages[2].url);
  const [activePrompt, setActivePrompt] = useState(sampleImages[2].prompt);
  const [isDemoImage, setIsDemoImage] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [stylePreset, setStylePreset] = useState("none");

  useEffect(() => {
    if (location.state?.prompt) {
      setInput(location.state.prompt);
    }
  }, [location.state]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    if (!user) {
      setShowLogin(true);
      return;
    }

    setLoading(true);
    const result = await generateImage(trimmed, stylePreset);
    if (result?.resultImage) {
      setImage(result.resultImage);
      setActivePrompt(trimmed);
      setIsDemoImage(Boolean(result.isDemo));
      setIsImageLoaded(true);
    }
    setLoading(false);
  };

  const handleDownload = () => {
    const ext = image.startsWith("data:image/svg+xml") ? "svg" : "png";
    const safeName = activePrompt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);

    const link = document.createElement("a");
    link.href = image;
    link.download = `imagify-${safeName || "artwork"}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 40 }}
      transition={{ duration: 0.6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center min-h-[80vh] py-8"
    >
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col items-center w-full max-w-2xl"
      >
        <div className="relative w-full max-w-sm">
          <img
            src={image}
            alt={activePrompt}
            className="w-full aspect-square object-cover rounded-2xl shadow-xl border border-white/80 bg-white"
          />

          {isDemoImage && isImageLoaded && (
            <span className="absolute top-3 left-3 bg-amber-500/95 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
              Demo Mode Preview
            </span>
          )}

          <span
            className={`absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-blue-600 to-teal-500 rounded-b-2xl ${
              loading ? "w-full transition-all duration-[8s] ease-out" : "w-0"
            }`}
          />
        </div>

        <p
          className={`mt-2.5 text-sm text-slate-600 flex items-center gap-2 ${
            loading ? "visible" : "invisible"
          }`}
        >
          <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
          Generating your artwork...
        </p>

        {!isImageLoaded && (
          <div className="w-full mt-4 space-y-4">
            {/* Style Preset Selector */}
            <div className="flex flex-wrap justify-center gap-2">
              {stylePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setStylePreset(preset.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    stylePreset === preset.id
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white/80 text-slate-600 border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Prompt Input */}
            <div className="flex w-full bg-slate-700 text-white text-sm p-1 rounded-full shadow-lg">
              <input
                onChange={(e) => setInput(e.target.value)}
                value={input}
                type="text"
                maxLength={500}
                placeholder="Describe what you want to generate..."
                className="flex-1 bg-transparent outline-none px-5 sm:px-6 placeholder-color text-white"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-500 px-6 sm:px-10 py-3 rounded-full font-medium flex items-center gap-2 transition-colors shrink-0"
              >
                <Wand2 className="w-4 h-4" />
                <span>Generate</span>
              </button>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {samplePrompts.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setInput(suggestion)}
                  className="text-xs text-slate-600 bg-white/70 hover:bg-white border border-slate-200 px-3 py-1 rounded-full transition-colors max-w-xs truncate"
                  title={suggestion}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {isImageLoaded && (
          <div className="flex gap-3 flex-wrap justify-center text-sm mt-8">
            <button
              type="button"
              onClick={() => {
                setIsImageLoaded(false);
              }}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-900 text-slate-900 px-7 py-2.5 rounded-full font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Generate Another
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-8 py-2.5 rounded-full font-medium shadow-md transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        )}
      </form>

      {/* Saved Prompt History */}
      {history.length > 0 && (
        <section className="w-full max-w-4xl mt-16">
          <div className="flex items-center gap-2 mb-5">
            <History className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Generations
            </h2>
            <span className="text-xs text-slate-500 ml-1">
              ({history.length})
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {history.map((item) => (
              <div
                key={item._id}
                className="group relative bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => {
                    setImage(item.imageUrl);
                    setActivePrompt(item.prompt);
                    setInput(item.prompt);
                    setIsDemoImage(Boolean(item.isDemo));
                    setIsImageLoaded(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="block w-full text-left"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.prompt}
                    className="w-full aspect-square object-cover"
                  />
                  <div className="p-2.5">
                    <p className="text-xs text-slate-700 font-medium line-clamp-2">
                      {item.prompt}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => deleteHistoryImage(item._id)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-rose-600 opacity-0 group-hover:opacity-100 hover:bg-rose-50 shadow transition-all"
                  title="Remove from history"
                  aria-label="Delete image from history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};

export default Result;
