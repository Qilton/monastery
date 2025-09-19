import { useState } from "react";
import { MapPin, Mountain } from "lucide-react";
import monasteries from "../data/monasteries";
import MonasteryCard from "./MonasteryCard";
import InteractiveMap from "./InteractiveMap";

export default function Map() {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  
  const districts = ['all', 'North Sikkim', 'East Sikkim', 'South Sikkim', 'West Sikkim'];
  
  const filteredMonasteries = selectedDistrict === 'all' 
    ? monasteries 
    : monasteries.filter(m => m.district === selectedDistrict);

  return (
    <section id="explore" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            Interactive Discovery
          </div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Sacred Monasteries of Sikkim
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Journey through the spiritual landscape of the Himalayas, where ancient wisdom meets breathtaking beauty across four sacred districts.
          </p>
        </div>

        {/* Interactive 3D Map */}
        <div className="mb-16">
          <InteractiveMap 
            monasteries={monasteries}
            onMonasterySelect={(monastery) => {
              // Optional: scroll to monastery card or show details
              console.log('Selected monastery:', monastery);
            }}
          />
        </div>

        {/* District Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {districts.map((district) => (
            <button
              key={district}
              onClick={() => setSelectedDistrict(district)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                selectedDistrict === district
                  ? 'bg-amber-600 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-600 shadow-sm hover:shadow-md'
              }`}
            >
              {district === 'all' ? 'All Districts' : district}
            </button>
          ))}
        </div>

        {/* Monastery Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonasteries.map((monastery, index) => (
            <div 
              key={monastery.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <MonasteryCard monastery={monastery} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}