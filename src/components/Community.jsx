import { Users, GraduationCap, Heart, UserPlus } from "lucide-react";

export default function Community() {
  const features = [
    {
      icon: UserPlus,
      title: "Volunteer Program",
      text: "Join our dedicated team of volunteers helping to document and preserve sacred artifacts through digital archiving projects.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: GraduationCap,
      title: "Educational Resources",
      text: "Access comprehensive learning materials about Himalayan Buddhism, monastic traditions, and sacred arts.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Heart,
      title: "Support Preservation",
      text: "Your contributions directly support the maintenance of sacred sites and the digitization of precious manuscripts.",
      color: "from-rose-500 to-pink-600"
    },
  ];

  return (
    <section id="community" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            Community Impact
          </div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Join Our Mission
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Be part of a global community dedicated to preserving and promoting Sikkim's invaluable monastic heritage for future generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-200/50 hover:border-emerald-200">
                {/* Icon */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-10 h-10" />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-emerald-600 transition-colors duration-200">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-6">
                  {feature.text}
                </p>

                <button className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-6 py-3 rounded-xl transition-colors duration-200 font-medium">
                  Get Involved
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h3>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Every contribution, whether through volunteering, learning, or supporting, helps preserve these sacred traditions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-colors duration-200">
                  Start Volunteering
                </button>
                <button className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors duration-200">
                  Learn More
                </button>
              </div>
            </div>
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <div className="absolute top-12 right-8 w-1 h-1 bg-white rounded-full animate-pulse animation-delay-500"></div>
              <div className="absolute bottom-8 left-12 w-1.5 h-1.5 bg-white rounded-full animate-pulse animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}