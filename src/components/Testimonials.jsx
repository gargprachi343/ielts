import { motion } from "framer-motion";

const reviews = [
  {
    name: "Ananya Sharma",
    text: "I scored 7.5 Bands! The mock tests were exactly like the real exam.",
    gradient: "from-purple-500 to-pink-500",
    rotation: "rotate-2"
  },
  {
    name: "Rahul Verma",
    text: "The AI Speaking tool boosted my confidence a lot. Highly recommended!",
    gradient: "from-blue-500 to-teal-500",
    rotation: "-rotate-2"
  },
  {
    name: "Sofia Ali",
    text: "Amazing mentors and personalized study plan. I finally got my dream score.",
    gradient: "from-orange-500 to-yellow-500",
    rotation: "rotate-3"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            What Our Students Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-lg">
            Hear from students who used our platform and achieved their dream IELTS score.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((r, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              key={idx}
              className="relative p-8 rounded-2xl"
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${r.gradient} opacity-10 rounded-2xl ${r.rotation}`}
              ></div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full opacity-20"></div>

              {/* Content */}
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-xl relative z-10">
                <p className="italic text-gray-700 mb-6 text-lg">"{r.text}"</p>
                <h4 className="font-semibold text-gray-900 text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {r.name}
                </h4>
                <span className="block text-sm text-gray-500 mt-1">IELTS Student</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
