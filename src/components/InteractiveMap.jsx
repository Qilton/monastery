import { useEffect, useRef, useState } from 'react';
import { MapPin, Mountain, Info, Eye } from 'lucide-react';

// For now, I'll create a custom 3D-like map using CSS transforms and positioning
// You can replace this with Mapbox GL JS later for true 3D mapping
export default function InteractiveMap({ monasteries, onMonasterySelect }) {
  const mapRef = useRef(null);
  const [selectedMonastery, setSelectedMonastery] = useState(null);
  const [mapRotation, setMapRotation] = useState(0);

  // Sikkim districts with approximate positions (for demonstration)
  const districtPositions = {
    'North Sikkim': { x: 50, y: 20, color: '#3B82F6' },
    'East Sikkim': { x: 70, y: 50, color: '#10B981' },
    'West Sikkim': { x: 30, y: 60, color: '#F59E0B' },
    'South Sikkim': { x: 50, y: 80, color: '#EF4444' }
  };

  // Position monasteries within their districts
  const getMonasteryPosition = (monastery, index) => {
    const district = districtPositions[monastery.district];
    if (!district) return { x: 50, y: 50 };
    
    // Scatter monasteries around district center
    const angle = (index * 60) * (Math.PI / 180);
    const radius = 8;
    
    return {
      x: district.x + Math.cos(angle) * radius,
      y: district.y + Math.sin(angle) * radius,
      color: district.color
    };
  };

  const handleMonasteryClick = (monastery) => {
    setSelectedMonastery(monastery);
    if (onMonasterySelect) {
      onMonasterySelect(monastery);
    }
  };

  const rotateMap = () => {
    setMapRotation(prev => (prev + 15) % 360);
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-100 via-green-50 to-amber-50 rounded-3xl overflow-hidden shadow-inner border border-slate-200">
      {/* 3D Map Container */}
      <div 
        ref={mapRef}
        className="relative w-full h-full transition-transform duration-1000 ease-in-out"
        style={{
          transform: `perspective(1000px) rotateX(15deg) rotateY(${mapRotation}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Background Mountains */}
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <Mountain
              key={i}
              className="absolute text-slate-600"
              size={40 + Math.random() * 30}
              style={{
                left: `${Math.random() * 90}%`,
                top: `${Math.random() * 80}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
                opacity: 0.3 + Math.random() * 0.4
              }}
            />
          ))}
        </div>

        {/* District Areas */}
        {Object.entries(districtPositions).map(([district, pos]) => (
          <div
            key={district}
            className="absolute rounded-full border-2 border-opacity-30 transition-all duration-300 hover:scale-110"
            style={{
              left: `${pos.x - 8}%`,
              top: `${pos.y - 8}%`,
              width: '16%',
              height: '16%',
              backgroundColor: pos.color + '20',
              borderColor: pos.color,
              transform: 'translateZ(10px)'
            }}
          >
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
              <span className="text-xs font-medium text-slate-600 bg-white px-2 py-1 rounded-full shadow-sm">
                {district}
              </span>
            </div>
          </div>
        ))}

        {/* Monasteries */}
        {monasteries.map((monastery, index) => {
          const pos = getMonasteryPosition(monastery, index);
          const isSelected = selectedMonastery?.id === monastery.id;
          
          return (
            <div
              key={monastery.id}
              className={`absolute cursor-pointer transition-all duration-300 transform hover:scale-125 ${
                isSelected ? 'z-20 scale-125' : 'z-10'
              }`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translateZ(${isSelected ? '30px' : '20px'}) translate(-50%, -50%)`
              }}
              onClick={() => handleMonasteryClick(monastery)}
            >
              {/* Monastery Marker */}
              <div className={`relative ${isSelected ? 'animate-pulse' : ''}`}>
                <div 
                  className={`w-6 h-6 rounded-full border-3 border-white shadow-lg transition-colors duration-300 ${
                    isSelected ? 'bg-amber-500' : 'bg-red-600 hover:bg-red-700'
                  }`}
                  style={{ borderColor: 'white' }}
                />
                
                {/* Monastery Icon */}
                <div className="absolute -top-2 -left-1 text-white text-sm">
                  🏯
                </div>
                
                {/* Tooltip */}
                <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                  isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-95 hover:opacity-100 hover:scale-100'
                }`}>
                  <div className="bg-white rounded-lg shadow-lg p-3 min-w-48 border border-slate-200">
                    <h4 className="font-semibold text-slate-800 text-sm mb-1">
                      {monastery.name}
                    </h4>
                    <p className="text-xs text-slate-600 mb-2">
                      {monastery.tibetan_name}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                      <MapPin size={10} />
                      <span>{monastery.district}</span>
                    </div>
                    <div className="flex gap-1">
                      {monastery.virtual_tour_available && (
                        <div className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs">
                          <Eye size={10} />
                          <span>Virtual Tour</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                        <Info size={10} />
                        <span>Details</span>
                      </div>
                    </div>
                  </div>
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                    <div className="w-3 h-3 bg-white border-b border-r border-slate-200 transform rotate-45"></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          onClick={rotateMap}
          className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-sm transition-colors duration-200"
          title="Rotate Map"
        >
          <div className="w-5 h-5 border-2 border-slate-600 rounded-full border-t-transparent animate-spin-slow"></div>
        </button>
        
        <button
          onClick={() => setSelectedMonastery(null)}
          className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-sm transition-colors duration-200"
          title="Reset View"
        >
          <MapPin size={20} className="text-slate-600" />
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg p-3 shadow-sm">
        <h4 className="text-xs font-semibold text-slate-700 mb-2">Districts</h4>
        <div className="grid grid-cols-2 gap-1 text-xs">
          {Object.entries(districtPositions).map(([district, pos]) => (
            <div key={district} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: pos.color }}
              ></div>
              <span className="text-slate-600 truncate">{district.replace(' Sikkim', '')}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Title */}
      <div className="absolute top-4 left-4 bg-white/90 rounded-lg px-4 py-2 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Mountain className="text-blue-600" size={20} />
          Sacred Sikkim
        </h3>
        <p className="text-xs text-slate-600">Interactive 3D Monastery Map</p>
      </div>
    </div>
  );
}
