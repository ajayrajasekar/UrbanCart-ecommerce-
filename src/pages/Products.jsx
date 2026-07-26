import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);

  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "All";
  const sort = searchParams.get("sort") || "";
  const page = Number(searchParams.get("page")) || 1;
  const maxPrice = searchParams.get("maxPrice") || "";

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await api.get("/products/categories");
      setCategories(data);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const params = new URLSearchParams({
        ...(keyword && { keyword }),
        ...(category !== "All" && { category }),
        ...(sort && { sort }),
        ...(maxPrice && { maxPrice }),
        page,
      });
      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.products);
      setPages(data.pages);
      setLoading(false);
    };
    fetchProducts();
  }, [keyword, category, sort, page, maxPrice]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.set("page", "1");
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shop All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="md:col-span-1 space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Category</h3>
            <div className="space-y-1">
              <button
                onClick={() => updateParam("category", "")}
                className={`block text-sm ${category === "All" ? "text-accent font-semibold" : "text-gray-600"}`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => updateParam("category", cat)}
                  className={`block text-sm ${category === cat ? "text-accent font-semibold" : "text-gray-600"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Max Price: ₹{maxPrice || "Any"}</h3>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={maxPrice || 5000}
              onChange={(e) => updateParam("maxPrice", e.target.value)}
              className="w-full accent-accent"
            />
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Sort By</h3>
            <select
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="w-full border border-gray-300 rounded-lg text-sm p-2"
            >
              <option value="">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="md:col-span-3">
          {loading ? (
            <p className="text-gray-500">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(pages).keys()].map((x) => (
                <button
                  key={x + 1}
                  onClick={() => updateParam("page", x + 1)}
                  className={`h-9 w-9 rounded-full text-sm font-medium ${
                    page === x + 1 ? "bg-accent text-white" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {x + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
