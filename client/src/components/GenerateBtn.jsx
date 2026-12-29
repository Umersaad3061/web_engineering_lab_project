import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Wand2 } from "lucide-react";
import { AppContext } from "../context/AppContext";

const GenerateBtn = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = () => {
    if (user) {
      navigate("/result");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0.2, y: 60 }}
      transition={{ duration: 0.7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="pb-16 pt-6 text-center"
    >
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-900 py-4 md:py-8">
        See the magic. Try now
      </h2>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={onClickHandler}
        className="inline-flex items-center gap-2.5 px-10 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-medium shadow-lg shadow-slate-900/15 transition-colors"
      >
        <span>Generate Images</span>
        <Wand2 className="w-5 h-5" />
      </motion.button>
    </motion.section>
  );
};

export default GenerateBtn;
