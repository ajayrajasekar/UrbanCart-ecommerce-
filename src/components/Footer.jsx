const Footer = () => {
  return (
    <footer className="bg-brand text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-2">
            Urban<span className="text-accent">Cart</span>
          </h3>
          <p className="text-sm text-gray-400">
            Dynamic product filtering, seamless checkout, and a shopping experience built for the modern web.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li>Home</li>
            <li>Shop</li>
            <li>My Orders</li>
            <li>Cart</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Contact</h4>
          <p className="text-sm text-gray-400">support@urbancart.com</p>
          <p className="text-sm text-gray-400">Mon - Sat, 9am - 6pm</p>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} UrbanCart. Built with the MERN Stack & Tailwind CSS.
      </div>
    </footer>
  );
};

export default Footer;
