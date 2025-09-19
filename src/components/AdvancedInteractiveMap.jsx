// Advanced 3D Map with Mapbox GL JS
// To use this, you need to:
// 1. Get a Mapbox API token from https://mapbox.com
// 2. npm install mapbox-gl react-map-gl
// 3. Replace the InteractiveMap component with this implementation

import { useEffect, useRef, useState } from 'react';
import Map, { Marker, Popup, NavigationControl, GeolocateControl } from 'react-map-gl';
import { MapPin, Mountain, Eye, Info } from 'lucide-react';
import 'mapbox-gl/dist/mapbox-gl.css';

// You need to set your Mapbox token here
const MAPBOX_TOKEN = 'your-mapbox-token-here';

export default function AdvancedInteractiveMap({ monasteries, onMonasterySelect }) {
  const [viewState, setViewState] = useState({
    longitude: 88.6139, // Center of Sikkim
    latitude: 27.5330,
    zoom: 9,
    pitch: 60,
    bearing: 0
  });
  
  const [selectedMonastery, setSelectedMonastery] = useState(null);

  // Sample coordinates for Sikkim monasteries (you should replace with real coordinates)
  const monasteryCoordinates = {
    'Rumtek Monastery': [88.7361, 27.2875],
    'Pemayangtse Monastery': [88.2428, 27.2167],
    'Tashiding Monastery': [88.2500, 27.2500],
    'Enchey Monastery': [88.6065, 27.3389],
    'Do Drul Chorten': [88.6065, 27.3185],
    'Ralang Monastery': [88.5167, 27.2333]
  };

  const handleMarkerClick = (monastery) => {
    setSelectedMonastery(monastery);
    if (onMonasterySelect) {
      onMonasterySelect(monastery);
    }
  };

  // Custom 3D terrain and building styles
  const mapStyle = {
    version: 8,
    sources: {
      'mapbox-dem': {
        type: 'raster-dem',
        url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
        tileSize: 512,
        maxzoom: 14
      }
    },
    layers: [
      {
        id: 'sky',
        type: 'sky',
        paint: {
          'sky-type': 'atmosphere',
          'sky-atmosphere-sun': [0.0, 0.0],
          'sky-atmosphere-sun-intensity': 15
        }
      }
    ]
  };

  return (
    <div className="w-full h-96 rounded-3xl overflow-hidden shadow-xl">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/satellite-streets-v12"
        terrain={{ source: 'mapbox-dem', exaggeration: 2 }}
        fog={{
          color: 'rgb(186, 210, 235)',
          'high-color': 'rgb(36, 92, 223)',
          'horizon-blend': 0.02,
          'space-color': 'rgb(11, 11, 25)',
          'star-intensity': 0.6
        }}
      >
        {/* Add terrain and 3D buildings */}
        <NavigationControl position="top-right" />
        <GeolocateControl position="top-right" />

        {/* Monastery Markers */}
        {monasteries.map((monastery) => {
          const coordinates = monasteryCoordinates[monastery.name];
          if (!coordinates) return null;

          return (
            <Marker
              key={monastery.id}
              longitude={coordinates[0]}
              latitude={coordinates[1]}
              anchor="bottom"
              onClick={() => handleMarkerClick(monastery)}
            >
              <div className="relative cursor-pointer group">
                {/* 3D Monastery Icon */}
                <div className="w-8 h-8 bg-red-600 rounded-full border-2 border-white shadow-lg transform transition-all duration-300 group-hover:scale-125 group-hover:bg-red-700">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-sm">🏯</span>
                  </div>
                </div>
                
                {/* Elevation marker */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-6 bg-red-600 opacity-60"></div>
              </div>
            </Marker>
          );
        })}

        {/* Popup for selected monastery */}
        {selectedMonastery && monasteryCoordinates[selectedMonastery.name] && (
          <Popup
            longitude={monasteryCoordinates[selectedMonastery.name][0]}
            latitude={monasteryCoordinates[selectedMonastery.name][1]}
            anchor="top"
            onClose={() => setSelectedMonastery(null)}
            className="monastery-popup"
          >
            <div className="p-4 min-w-64">
              <h3 className="font-bold text-lg text-slate-800 mb-2">
                {selectedMonastery.name}
              </h3>
              <p className="text-sm text-slate-600 mb-2">
                {selectedMonastery.tibetan_name}
              </p>
              <p className="text-sm text-slate-700 mb-3 line-clamp-3">
                {selectedMonastery.description}
              </p>
              
              <div className="flex gap-2">
                {selectedMonastery.virtual_tour_available && (
                  <button className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-lg text-sm hover:bg-emerald-200 transition-colors">
                    <Eye size={14} />
                    Virtual Tour
                  </button>
                )}
                <button className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm hover:bg-blue-200 transition-colors">
                  <Info size={14} />
                  Learn More
                </button>
              </div>
            </div>
          </Popup>
        )}
      </Map>

      {/* Custom Controls */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <h4 className="text-sm font-semibold text-slate-700 mb-2">3D Controls</h4>
        <div className="flex gap-2">
          <button
            onClick={() => setViewState(prev => ({ ...prev, pitch: prev.pitch + 15 }))}
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs transition-colors"
          >
            Tilt +
          </button>
          <button
            onClick={() => setViewState(prev => ({ ...prev, pitch: Math.max(0, prev.pitch - 15) }))}
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs transition-colors"
          >
            Tilt -
          </button>
          <button
            onClick={() => setViewState(prev => ({ ...prev, bearing: prev.bearing + 45 }))}
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs transition-colors"
          >
            Rotate
          </button>
        </div>
      </div>
    </div>
  );
}

/* Custom CSS for Mapbox popup */
/*
Add this to your index.css:

.monastery-popup .mapboxgl-popup-content {
  padding: 0;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.monastery-popup .mapboxgl-popup-tip {
  border-top-color: white;
}

.monastery-popup .mapboxgl-popup-close-button {
  font-size: 18px;
  padding: 8px;
  color: #64748b;
}

.monastery-popup .mapboxgl-popup-close-button:hover {
  background-color: #f1f5f9;
  border-radius: 6px;
}
*/
