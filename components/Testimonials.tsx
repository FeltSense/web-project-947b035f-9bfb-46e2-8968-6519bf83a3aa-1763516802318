import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Luxe Estate Properties made our dream home a reality. Their attention to detail, market expertise, and personalized service exceeded all expectations. The virtual tour feature saved us countless hours, and our agent was simply outstanding.",
      name: "Sarah Mitchell",
      role: "CEO",
      company: "TechVentures Inc.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      rating: 5
    },
    {
      quote: "From the advanced search filters to the mortgage calculator, every tool was intuitive and powerful. The team's professionalism and deep knowledge of luxury properties made our investment decision confident and seamless. Highly recommend!",
      name: "James Richardson",
      role: "Investment Director",
      company: "Capital Growth Partners",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      rating: 5
    },
    {
      quote: "Exceptional service from start to finish. The interactive property galleries and neighborhood guides provided everything we needed to make an informed decision. Our agent went above and beyond to ensure we found the perfect luxury home.",
      name: "Emily Chen",
      role: "Medical Director",
      company: "Riverside Healthcare",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover why discerning clients trust Luxe Estate Properties for their luxury real estate needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:scale-105"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-50"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Testimonial Stats */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="group hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100 text-lg">Luxury Properties Sold</div>
            </div>
            <div className="group hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100 text-lg">Client Satisfaction Rate</div>
            </div>
            <div className="group hover:scale-110 transition-transform duration-300">
              <div className="text-5xl font-bold mb-2">25+</div>
              <div className="text-blue-100 text-lg">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;