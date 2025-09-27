export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">IELTS Pro</h3>
          <p>Your trusted partner for IELTS preparation worldwide.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#features" className="hover:text-white">Features</a></li>
            <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Contact</h3>
          <p>Email: info@ieltspro.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
      <div className="text-center mt-8 text-sm text-gray-500">
        © {new Date().getFullYear()} IELTS Pro. All rights reserved.
      </div>
    </footer>
  );
}
