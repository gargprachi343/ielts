const features = [
  {
    title: "Speaking Practice",
    desc: "AI + mentor feedback to improve fluency and pronunciation.",
    icon: "🗣️",
    color: "from-green-400 to-emerald-500",
  },
  {
    title: "Mock Tests",
    desc: "Real exam-style tests with instant results.",
    icon: "📑",
    color: "from-yellow-400 to-amber-500",
  },
  {
    title: "AI Band Score Predictor",
    desc: "Get your estimated IELTS band instantly.",
    icon: "🤖",
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "Personal Mentorship",
    desc: "1-on-1 sessions with certified IELTS trainers.",
    icon: "🎓",
    color: "from-pink-400 to-rose-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-12">Our Key Features</h2>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 pt-32 relative overflow-hidden group min-h-[300px]"
            >
              {/* Colorful top block */}
              <div
                className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-r ${f.color} rounded-t-2xl`}
              ></div>

              {/* Icon inside color block */}
              <div className="absolute top-16 left-1/2 -translate-x-1/2">
                <div
                  className={`w-24 h-24 flex items-center justify-center text-4xl bg-gradient-to-r ${f.color} text-white rounded-xl shadow-md`}
                >
                  {f.icon}
                </div>
              </div>

              {/* Content */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {f.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
