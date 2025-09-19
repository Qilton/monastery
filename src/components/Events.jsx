import { useState } from "react";
import { Calendar, MapPin, Clock, X, ExternalLink, Users, Info, Plus } from "lucide-react";

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      id: 1,
      title: "Losar (Tibetan New Year)",
      date: "February 12-14, 2024",
      startDate: "2024-02-12",
      endDate: "2024-02-14",
      time: "Dawn to Dusk",
      place: "Rumtek Monastery",
      desc: "Welcome the Tibetan New Year with traditional prayers, sacred mask dances, and community celebrations in the heart of Sikkim's spiritual capital.",
      fullDescription: "Losar, the Tibetan New Year, is the most significant festival in the Buddhist calendar. This three-day celebration at Rumtek Monastery features ancient rituals, vibrant mask dances (Chham), butter sculpture displays, and traditional music performances. Monks perform sacred rituals to purify the past year and welcome prosperity. Visitors can witness the spectacular fire ceremony, taste traditional Tibetan delicacies like khapse and guthuk, and participate in prayer flag hanging ceremonies. The monastery is decorated with intricate sand mandalas and colorful prayer flags, creating a truly magical atmosphere.",
      activities: [
        "Traditional Cham dance performances",
        "Butter sculpture exhibitions", 
        "Sacred fire ceremonies",
        "Prayer flag hanging rituals",
        "Traditional Tibetan feast",
        "Sand mandala creation"
      ],
      schedule: [
        { time: "6:00 AM", activity: "Morning prayers and incense ceremony" },
        { time: "9:00 AM", activity: "Traditional mask dance performances" },
        { time: "12:00 PM", activity: "Community feast and cultural exchange" },
        { time: "3:00 PM", activity: "Prayer flag ceremony" },
        { time: "6:00 PM", activity: "Evening meditation and closing prayers" }
      ],
      capacity: "Open to all visitors",
      contact: "Rumtek Monastery Office: +91-3592-252500",
      dresscode: "Modest attire required. Remove shoes before entering prayer halls.",
      color: "from-red-500 to-orange-500"
    },
    {
      id: 2,
      title: "Guru Drakmar Chham",
      date: "March 8, 2024",
      startDate: "2024-03-08",
      endDate: "2024-03-08", 
      time: "10:00 AM - 4:00 PM",
      place: "Pemayangtse Monastery",
      desc: "Witness the mesmerizing red mask dance depicting the triumph of good over evil, performed by monks in elaborate traditional costumes.",
      fullDescription: "Guru Drakmar Chham is a sacred mask dance festival celebrating Guru Padmasambhava's victory over evil spirits. Performed exclusively at Pemayangtse Monastery, this rare ceremony features monks in elaborate red masks and silk robes executing ancient choreographed movements. The dance tells the story of Guru Rinpoche's eight manifestations and his establishment of Buddhism in Tibet. Each movement has deep spiritual significance, representing the transformation of negative emotions into wisdom. The ceremony includes traditional music with long horns, drums, and cymbals, creating a transcendent atmosphere for both participants and observers.",
      activities: [
        "Sacred red mask dance performance",
        "Traditional Tibetan music ensemble",
        "Monastery tour with historical artifacts",
        "Meditation session with resident monks",
        "Traditional blessing ceremonies",
        "Local handicraft exhibition"
      ],
      schedule: [
        { time: "10:00 AM", activity: "Opening prayers and monastery blessing" },
        { time: "11:00 AM", activity: "Guru Drakmar Chham dance performance" },
        { time: "1:00 PM", activity: "Traditional lunch and monastery tour" },
        { time: "2:30 PM", activity: "Meditation session and teachings" },
        { time: "3:30 PM", activity: "Closing ceremony and blessings" }
      ],
      capacity: "Limited to 200 visitors",
      contact: "Pemayangtse Monastery: +91-3595-250643",
      dresscode: "Conservative clothing. Photography allowed in designated areas only.",
      color: "from-purple-500 to-indigo-600"
    },
    {
      id: 3,
      title: "Bum Chu Festival",
      date: "April 14-15, 2024",
      startDate: "2024-04-14",
      endDate: "2024-04-15",
      time: "Early Morning",
      place: "Tashiding Monastery",
      desc: "Experience the sacred water blessing ceremony where holy water levels predict the year's fortunes for the entire region.",
      fullDescription: "The Bum Chu Festival is one of Sikkim's most mystical and revered ceremonies, held annually at the sacred Tashiding Monastery. The festival centers around a sacred pot (Bum) that was blessed by Guru Padmasambhava in the 8th century. Each year, the pot is opened to reveal the water level, which determines the prosperity and challenges the coming year will bring to Sikkim. Thousands of devotees gather before dawn to witness this miracle and receive holy water blessed by the ancient pot. The ceremony is accompanied by traditional prayers, butter lamp offerings, and community celebrations that showcase the deep spiritual heritage of the region.",
      activities: [
        "Sacred pot opening ceremony",
        "Holy water distribution",
        "Traditional butter lamp offerings",
        "Sunrise meditation on sacred grounds", 
        "Community prayers and chanting",
        "Local cultural performances"
      ],
      schedule: [
        { time: "4:00 AM", activity: "Gathering and pre-dawn prayers" },
        { time: "5:30 AM", activity: "Sacred Bum Chu pot opening ceremony" },
        { time: "6:30 AM", activity: "Holy water blessing distribution" },
        { time: "8:00 AM", activity: "Community breakfast and cultural exchange" },
        { time: "10:00 AM", activity: "Meditation and monastery exploration" },
        { time: "12:00 PM", activity: "Closing prayers and departure blessings" }
      ],
      capacity: "Open to all devotees",
      contact: "Tashiding Monastery: +91-3595-250987",
      dresscode: "Warm clothing recommended for early morning ceremony. Respectful attire required.",
      color: "from-blue-500 to-cyan-600"
    },
  ];

  // Function to generate Google Calendar link
  const addToGoogleCalendar = (event) => {
    const startDate = new Date(event.startDate + 'T00:00:00').toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDate = new Date(event.endDate + 'T23:59:59').toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(event.fullDescription + '\n\nLocation: ' + event.place + '\n\nContact: ' + event.contact)}&location=${encodeURIComponent(event.place)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  const openModal = (event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            Cultural Calendar
          </div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Sacred Celebrations
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Immerse yourself in the vibrant spiritual traditions and timeless festivals that bring Sikkim's monastic communities to life.
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/50 hover:border-orange-200">
                <div className="md:flex">
                  {/* Date Section */}
                  <div className={`md:w-1/3 bg-gradient-to-br ${event.color} p-8 text-white relative overflow-hidden`}>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Upcoming Event</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                      <div className="space-y-2 text-sm opacity-90">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {event.date}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {event.place}
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  </div>

                  {/* Content Section */}
                  <div className="md:w-2/3 p-8">
                    <div className="md:hidden mb-4">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">{event.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.place}</span>
                      </div>
                    </div>
                    
                    <p className="text-slate-700 leading-relaxed mb-6 text-lg">
                      {event.desc}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button 
                        onClick={() => openModal(event)}
                        className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
                      >
                        <Info className="w-4 h-4" />
                        Learn More
                      </button>
                      <button 
                        onClick={() => addToGoogleCalendar(event)}
                        className="border-2 border-orange-200 text-orange-700 px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add to Calendar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-4xl max-h-[90vh] w-full overflow-hidden shadow-2xl">
              {/* Modal Header */}
              <div className={`bg-gradient-to-r ${selectedEvent.color} p-6 text-white relative`}>
                <button 
                  onClick={closeModal}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="pr-12">
                  <h2 className="text-3xl font-bold mb-2">{selectedEvent.title}</h2>
                  <div className="flex flex-wrap gap-4 text-sm opacity-90">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {selectedEvent.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {selectedEvent.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {selectedEvent.place}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-4">About This Event</h3>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      {selectedEvent.fullDescription}
                    </p>

                    <div className="bg-slate-50 rounded-xl p-4 mb-6">
                      <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Event Details
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Capacity:</span>
                          <span className="text-slate-800">{selectedEvent.capacity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Contact:</span>
                          <span className="text-slate-800 text-xs">{selectedEvent.contact}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Dress Code:</span>
                          <span className="text-slate-800 text-xs">{selectedEvent.dresscode}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-4">Event Schedule</h4>
                    <div className="space-y-3 mb-6">
                      {selectedEvent.schedule.map((item, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg text-sm font-medium min-w-fit">
                            {item.time}
                          </div>
                          <div className="text-slate-700 text-sm leading-relaxed">
                            {item.activity}
                          </div>
                        </div>
                      ))}
                    </div>

                    <h4 className="font-semibold text-slate-800 mb-4">Key Activities</h4>
                    <ul className="space-y-2 mb-6">
                      {selectedEvent.activities.map((activity, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
                          <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => addToGoogleCalendar(selectedEvent)}
                    className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors duration-200 font-medium flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add to Google Calendar
                  </button>
                  <button 
                    onClick={closeModal}
                    className="border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors duration-200 font-medium"
                  >
                    Close
                  </button>
                  <button className="border-2 border-orange-200 text-orange-700 px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors duration-200 font-medium flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}