import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonialsData } from "../assets/assets";

const Testimonials = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 60 }}
      transition={{ duration: 0.7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center my-24 py-8"
    >
      <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-slate-900 text-center">
        Creator Testimonials
      </h2>
      <p className="text-slate-500 mb-12 text-center">
        What designers and developers say about Imagify
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        {testimonialsData.map((testimonial) => (
          <div
            key={testimonial.name}
            className="bg-white/75 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div
                className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.accent} text-white font-semibold flex items-center justify-center shadow-md`}
              >
                {testimonial.initials}
              </div>
              <h3 className="text-lg font-semibold mt-4 text-slate-900">
                {testimonial.name}
              </h3>
              <p className="text-sm text-slate-500 mb-3">{testimonial.role}</p>

              <div className="flex gap-1 mb-4" aria-label={`${testimonial.stars} stars`}>
                {Array.from({ length: testimonial.stars }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
