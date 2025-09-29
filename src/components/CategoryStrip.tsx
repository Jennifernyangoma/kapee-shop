const cats = [
  { 
    title: "Mobiles", 
    src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
  },
  { 
    title: "Laptops", 
    src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
  },
  { 
    title: "Fashion", 
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
  },
  { 
    title: "Home & Kitchen", 
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
  },
  { 
    title: "Sports", 
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
  },
];

export default function CategoryStrip() {
  return (
    <section className="container-max mt-8">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
        {cats.map((c) => (
          <button
            key={c.title}
            className="card flex h-24 flex-col items-center justify-center gap-2 hover:shadow"
          >
            {c.src ? (
              <img
                src={c.src}
                alt={c.title}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-brand/10" />
            )}
            <span className="text-sm font-medium">{c.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
