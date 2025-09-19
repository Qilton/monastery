import { Archive as ArchiveIcon } from "lucide-react";
import { Link } from "react-router-dom";

export default function Archive() {
  const archives = [
    { 
      id: 1,
      img:"https://www.lionsroar.com/wp-content/uploads/2024/02/sutra.jpg",
      title: "Ancient Buddhist Sutra", 
      meta: "17th Century, Rumtek Monastery", 
      text: "Sacred manuscript written in gold ink on traditional handmade paper, containing ancient Buddhist teachings.",
      color: "from-blue-500 to-indigo-600"
    },
    { 
      id: 2,
      img:"https://m.media-amazon.com/images/I/61Rzj5Lf6hL._AC_SL500_.jpg",
      title: "Sacred Vajra Collection", 
      meta: "18th Century, Pemayangtse Monastery", 
      text: "Ornate bronze ritual objects with intricate carvings, used in traditional Buddhist ceremonies.",
      color: "from-purple-500 to-pink-600"
    },
    { 
      id: 3,
      img:"https://india.norbulingka.org/cdn/shop/files/THPGCB018-1.webp?v=1724755174&width=1200",
      title: "Thangka of Guru Padmasambhava", 
      meta: "19th Century, Tashiding Monastery", 
      text: "Exquisite silk appliqué thangka depicting the founder of Tibetan Buddhism in vivid colors.",
      color: "from-orange-500 to-red-600"
    },
  ];

  return (
    <section id="archive" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <ArchiveIcon className="w-4 h-4" />
            Digital Preservation
          </div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Sacred Digital Archive
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover our meticulously preserved collection of ancient artifacts, manuscripts, and cultural treasures from Sikkim's monasteries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {archives.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/50 hover:border-blue-200 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image Header */}
              <div className={`h-60 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center overflow-hidden border-2 border-white/30">
                    <img 
                      src={item.img} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                  {item.title}
                </h3>
                
                <p className="text-sm font-medium text-slate-500 mb-3">
                  {item.meta}
                </p>
                
                <p className="text-slate-600 leading-relaxed mb-6">
                  {item.text}
                </p>

                <Link 
                  to={`/archive/${item.id}`}
                  className="w-full bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 px-4 py-3 rounded-xl transition-colors duration-200 font-medium text-sm flex items-center justify-center"
                >
                  View in Archive
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}