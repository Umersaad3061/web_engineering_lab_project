import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";
import { sampleImages } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = (promptText = "") => {
    if (user) {
      navigate("/result", { state: promptText ? { prompt: promptText } : undefined });
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.section
      className="flex flex-col justify-center items-center text-center my-16 sm:my-20"
      initial={{ opacity: 0.2, y: 60 }}
      transition={{ duration: 0.7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="text-slate-600 inline-flex items-center gap-2 bg-white/90 px-5 py-1.5 rounded-full border border-slate-300 shadow-sm text-xs sm:text-sm font-medium"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
      >
        <p>Best text to image generator</p>
        <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
      </motion.div>

      <motion.h1
        className="text-4xl sm:text-6xl lg:text-7xl max-w-[340px] sm:max-w-[660px] mx-auto mt-8 font-medium leading-[1.08] tracking-tight text-slate-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.8 }}
      >
        Turn text to{" "}
        <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
          image
        </span>
        , in seconds.
      </motion.h1>

      <motion.p
        className="text-center max-w-xl mx-auto mt-5 text-slate-600 text-sm sm:text-base leading-relaxed"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Unleash your creativity with AI. Describe any scene, choose an artistic
        style, and transform your imagination into ready-to-download artwork.
      </motion.p>

      <motion.button
        onClick={() => onClickHandler()}
        className="sm:text-lg text-white bg-zinc-900 hover:bg-zinc-800 mt-8 px-10 py-3 flex items-center gap-2.5 rounded-full shadow-lg shadow-slate-900/15 transition-colors"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          default: { duration: 0.3 },
          opacity: { delay: 0.55, duration: 0.7 },
        }}
      >
        <span>Generate Images</span>
        <Wand2 className="w-5 h-5" />
      </motion.button>

      <motion.div
        className="grid grid-cols-3 sm:grid-cols-6 mt-14 gap-3 sm:gap-4 max-w-3xl w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.8 }}
      >
        {sampleImages.map((item) => (
          <motion.button
            type="button"
            key={item.id}
            onClick={() => onClickHandler(item.prompt)}
            whileHover={{ scale: 1.06, y: -4 }}
            className="rounded-xl overflow-hidden shadow-md border border-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer w-full"
            title={`Try prompt: "${item.prompt}"`}
          >
            <img
              src={item.url}
              alt={item.prompt}
              className="w-full aspect-square object-cover block"
            />
          </motion.button>
        ))}
      </motion.div>

      <motion.p
        className="mt-3 text-xs sm:text-sm text-slate-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        Click any sample artwork to try its prompt in Imagify
      </motion.p>
    </motion.section>
  );
};

export default Header;
