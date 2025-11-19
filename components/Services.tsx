import React from 'react';
import { Home, Search, Video, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Property Showcase Carousel',
      description: 'Experience our full-width hero section featuring stunning property showcases with seamless carousel navigation, highlighting premium listings with exceptional visual appeal.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Search,
      title: 'Advanced Search Filters',
      description: 'Discover your dream property effortlessly with intelligent filters for location, price range, bedrooms, bathrooms, and property type tailored to your exact preferences.',
      gradient: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Video,
      title: 'Virtual Tour Integration',
      description: 'Immerse yourself in interactive 3D property galleries and virtual tours, allowing you to explore every corner of your potential new home from anywhere in the world.',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'Expert Agent Profiles',
      description: 'Connect with our team of seasoned real estate professionals. View detailed agent profiles, expertise areas, and direct contact information for personalized service.',
      gradient: 'from-blue-600 to-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Services & Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive suite of luxury real estate solutions designed to elevate your property search experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Mortgage Calculator & Guides
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Make informed financial decisions with our intelligent mortgage calculator and comprehensive neighborhood guides featuring local amenities, schools, and market insights.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Interactive Map & Inquiry Forms
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Navigate properties with precision using our interactive map integration. Submit instant inquiries through streamlined forms designed for quick response and personalized attention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;