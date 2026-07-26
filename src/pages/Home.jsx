import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { FiArrowRight } from "react-icons/fi";

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await api.get("/products?limit=4&sort=rating");
      setFeatured(data.products);
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-brand text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">
              New Season Arrivals
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Shop Smarter with <span className="text-accent">UrbanCart</span>
            </h1>
            <p className="mt-4 text-gray-300 text-lg">
              Discover curated fashion, electronics, and lifestyle products with dynamic filtering
              built for a fast, personalized shopping experience.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 bg-accent hover:bg-orange-600 transition px-6 py-3 rounded-full font-semibold"
            >
              Shop Now <FiArrowRight />
            </Link>
          </div>
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
              alt="Shopping"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Top Rated Picks</h2>
          <Link to="/products" className="text-accent font-semibold text-sm hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Category Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { name: "Clothing", img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500" },
            { name: "Footwear", img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500" },
            { name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500" },
            { name: "Gadgets", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
            { name: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="relative rounded-2xl overflow-hidden h-40 bg-gray-200 flex items-end p-4 group"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
              <h3 className="relative text-white text-lg font-bold">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
