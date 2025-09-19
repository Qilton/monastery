import { Link } from "react-router-dom";
import { Star, MapPin, Eye, ArrowRight } from "lucide-react";



export default function MonasteryCard({ monastery }) {
  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/50 hover:border-amber-200">
      {/* Image Container with fixed dimensions */}
      <div className="relative h-70 overflow-hidden bg-slate-100">
        <img 
          src={monastery.img} 
          alt={monastery.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{monastery.also_known_as}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors duration-200">
          {monastery.name}
        </h3>
        
        {/* Tibetan Name */}
        <p className="text-amber-700 text-sm font-medium mb-3 italic">
          {monastery.tibetan_name}
        </p>
        
        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {monastery.description}
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          {monastery.virtual_tour_available && (
            <button className="flex-1 bg-emerald-50 text-emerald-700 px-4 py-2.5 rounded-xl hover:bg-emerald-100 transition-colors duration-200 font-medium text-sm flex items-center justify-center gap-2">
              <Eye className="w-4 h-4" />
              Virtual Tour
            </button>
          )}
          
          <Link
            to={`/monastery/${monastery.id}`}
            className="flex-1 bg-amber-600 text-white px-4 py-2.5 rounded-xl hover:bg-amber-700 transition-colors duration-200 font-medium text-sm flex items-center justify-center gap-2 group/link"
          >
            Learn More
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
}