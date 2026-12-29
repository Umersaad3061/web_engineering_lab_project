import { motion } from "framer-motion";
import { Download, Eye, Wand2 } from "lucide-react";
import { stepsData } from "../assets/assets";

const iconMap = {
  eye: Eye,
  wand: Wand2,
  download: Download,
};

const Steps = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 60 }}
      transition={{ duration: 0.7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center my-28"
    >
      <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-slate-900">
        How it works
      </h2>
      <p className="text-base sm:text-lg text-slate-500 mb-10 text-center">
        Transform words into stunning images in three simple steps
      </p>

      <div className="space-y-4 w-full max-w-3xl">
        {stepsData.map((item, index) => {
          const IconComponent = iconMap[item.iconKey] || Wand2;
          return (
            <div
              key={item.title}
              className="flex items-start sm:items-center gap-5 p-5 px-6 sm:px-8 bg-white/75 backdrop-blur-sm shadow-sm hover:shadow-md border border-slate-200/80 rounded-2xl cursor-default hover:scale-[1.015] transition-all duration-300"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-0.5">
                  Step {index + 1}
                </p>
                <h3 className="text-lg sm:text-xl font-medium text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Steps;
