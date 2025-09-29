import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="container-max mt-6 grid gap-4 md:grid-cols-3">
      {/* Big banner left */}
      <Link
        to="/shop"
        className="card relative col-span-2 overflow-hidden group"
      >
        <img
          src="https://i.pinimg.com/1200x/74/c6/77/74c677d20cde6c8d84680dcfe0ac83e1.jpg"
          alt="Main promo"
          className="h-64 w-full object-cover md:h-[420px] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-3xl font-extrabold">Apple Watch Series 5</h2>
          <p className="opacity-60 text-lg">Up to 40% off best sellers</p>
          <button className="mt-3 rounded bg-white px-4 py-1.5 text-sm font-semibold text-black hover:bg-gray-200">
            Shop Now
          </button>
        </div>
      </Link>

      {/* Right side stacked banners */}
      <div className="grid gap-4">
        {/* Banner 1 */}
        <Link
          to="/shop"
          className="card relative overflow-hidden group h-32 md:h-48"
        >
          <img
            src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
            alt="Promo 2"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute left-4 bottom-4 text-white">
            <h3 className="font-semibold text-lg">Headphones</h3>
            <p className="text-sm opacity-90">Latest Collection</p>
          </div>
        </Link>

        {/* Banner 2 */}
        <Link
          to="/shop"
          className="card relative overflow-hidden group h-32 md:h-48"
        >
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
            alt="Promo 3"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute left-4 bottom-4 text-white">
            <h3 className="font-semibold text-lg">Laptops</h3>
            <p className="text-sm opacity-90">Powerful & Sleek</p>
          </div>
        </Link>
      </div>
    </section>
  );
}