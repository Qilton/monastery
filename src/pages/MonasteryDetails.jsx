import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Star } from "lucide-react";
import monasteries from "../data/monasteries";

export default function MonasteryDetails() {
  const { id } = useParams();
  const monastery = monasteries.find(
    (m) => m.id.toString() === id || m.name.toLowerCase().includes(id)
  );

  if (!monastery) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-12 h-12 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Monastery not found</h2>
          <p className="text-slate-600 mb-6">The monastery you're looking for doesn't exist in our records.</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors duration-200 mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Monasteries
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-80 overflow-hidden">
            <img 
              src={monastery.img} 
              alt={monastery.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-center z-10">
                <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">{monastery.name}</h1>
                <p className="text-lg opacity-90 drop-shadow-md">{monastery.tibetan_name}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="flex items-center gap-2 text-slate-600 mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{monastery.also_known_as}</span>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-700 leading-relaxed mb-8">{monastery.description}</p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-600" />
                    Historical Significance
                  </h3>
                  <p className="text-slate-700 leading-relaxed">{monastery.significance}</p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {monastery.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2.5 flex-shrink-0"></div>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Sacred Festivals</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {monastery.festivals.map((festival, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                      <span className="text-slate-700 font-medium">{festival}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}