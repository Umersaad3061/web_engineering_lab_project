import { motion } from "framer-motion";
import { sampleImages } from "../assets/assets";

const Description = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 60 }}
      transition={{ duration: 0.7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center my-24 px-2 md:px-12"
    >
      <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-slate-900 text-center">
        Create AI Images
      </h2>
      <p className="text-slate-500 mb-10 text-center">
        Turn your imagination into crisp, downloadable visuals
      </p>

      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14 max-w-5xl w-full">
        <img
          src={sampleImages[0].url}
          alt="AI generated alpine sunrise artwork"
          className="w-full max-w-sm rounded-2xl shadow-xl border border-white/80"
        />

        <div className="text-left">
          <h3 className="text-2xl sm:text-3xl font-medium max-w-lg mb-4 text-slate-900 leading-snug">
            Introducing the AI-Powered Text to Image Generator
          </h3>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Easily bring your ideas to life with our streamlined AI generator.
            Whether you need concept art, social media graphics, or unique
            illustrations, Imagify converts short text prompts into polished
            visuals with just a click.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Built with secure JWT authentication, atomic credit management,
            selectable artistic style presets, and saved generation history so
            you can revisit or download your favorite creations anytime.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default Description;
