import { Play, Heart, MessageCircle } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    type: "reel",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    title: "Luxury Perfume Campaign",
    likes: "12.4k",
    comments: "342"
  },
  {
    id: 2,
    type: "carousel",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    title: "Fashion Week Lookbook",
    likes: "8.2k",
    comments: "156"
  },
  {
    id: 3,
    type: "post",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    title: "Corporate Rebranding",
    likes: "5.1k",
    comments: "89"
  },
  {
    id: 4,
    type: "reel",
    img: "https://images.unsplash.com/photo-1512412046876-f386342eddb3?auto=format&fit=crop&q=80&w=800",
    title: "Wellness App Launch",
    likes: "15.8k",
    comments: "892"
  },
  {
    id: 5,
    type: "post",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
    title: "Real Estate Property Tour",
    likes: "9.3k",
    comments: "210"
  },
  {
    id: 6,
    type: "carousel",
    img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    title: "Skincare Product Launch",
    likes: "11.2k",
    comments: "445"
  }
];

export default function CreativeGallery() {
  return (
    <section id="gallery" className="relative w-full py-24 px-4 md:px-8 bg-brand-bg overflow-hidden select-none border-b border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Gallery</span>
          </h2>
          <p className="font-subheading text-slate-400 max-w-2xl text-sm md:text-base">
            An editorial showcase of premium social media creatives, from high-converting reels to aesthetic carousel identities.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`relative group overflow-hidden rounded-md md:rounded-xl bg-slate-900 cursor-pointer ${item.id === 1 || item.id === 4 ? 'row-span-2' : ''}`}
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 min-h-[200px]"
              />
              
              {/* Type Indicator */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4 opacity-70 group-hover:opacity-0 transition-opacity">
                {item.type === 'reel' && <Play fill="white" size={20} className="drop-shadow-md text-white" />}
                {item.type === 'carousel' && <div className="w-5 h-5 flex flex-wrap gap-0.5 drop-shadow-md"><div className="w-2 h-2 bg-white rounded-sm"/><div className="w-2 h-2 bg-white rounded-sm"/><div className="w-2 h-2 bg-white rounded-sm"/><div className="w-2 h-2 bg-white rounded-sm"/></div>}
              </div>

              {/* Hover Glass Overlay */}
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                <h3 className="font-heading font-bold text-sm md:text-lg text-center mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h3>
                <div className="flex items-center gap-4 md:gap-6 font-subheading font-bold text-xs md:text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  <span className="flex items-center gap-1.5"><Heart size={16} fill="white" /> {item.likes}</span>
                  <span className="flex items-center gap-1.5"><MessageCircle size={16} fill="white" /> {item.comments}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
