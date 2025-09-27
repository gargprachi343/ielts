export default function Hero() {
  return (
    <section className="pt-24 md:pt-28 pb-16 bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Achieve Your Dream IELTS Band Score 🚀
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Join our modern IELTS Institute with AI-powered practice tests, expert mentors,
            and real exam simulations.
          </p>
          <a
            href="#features"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg transition"
          >
            Get Started
          </a>
        </div>

        <div className="flex-1 mt-8 md:mt-0">
          <img src="/hero.png" alt="IELTS Preparation" className="w-full rounded-lg shadow-lg" />
        </div>
      </div>
    </section>
  );
}
