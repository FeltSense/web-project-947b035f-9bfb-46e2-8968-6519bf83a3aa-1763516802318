'use client';

import { Search, MapPin, Home, Bed, DollarSign } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Discover Your
                <span className="block text-blue-600">Dream Home</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
                Premium properties curated for discerning buyers. Experience luxury living with Luxe Estate Properties.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Explore Properties
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl border-2 border-gray-200">
                Virtual Tour
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-blue-600">500+</p>
                <p className="text-sm md:text-base text-gray-600 font-medium">Premium Listings</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-blue-600">1200+</p>
                <p className="text-sm md:text-base text-gray-600 font-medium">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-blue-600">15+</p>
                <p className="text-sm md:text-base text-gray-600 font-medium">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Content - Search Card */}
          <div className="lg:pl-8">
            <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Find Your Perfect Property</h2>
                <p className="text-gray-600">Advanced search with custom filters</p>
              </div>

              <div className="space-y-4">
                {/* Location */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <MapPin size={18} className="text-blue-600" />
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Enter city, neighborhood, or ZIP"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Home size={18} className="text-blue-600" />
                    Property Type
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors bg-white">
                    <option>All Types</option>
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Condo</option>
                    <option>Villa</option>
                    <option>Penthouse</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <DollarSign size={18} className="text-blue-600" />
                    Price Range
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Min Price"
                      className="px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Max Price"
                      className="px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Bed size={18} className="text-blue-600" />
                    Bedrooms
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {['1', '2', '3', '4', '5+'].map((bed) => (
                      <button
                        key={bed}
                        className="px-4 py-3 rounded-lg border-2 border-gray-200 hover:border-blue-600 hover:bg-blue-50 transition-all duration-200 font-semibold text-gray-700 hover:text-blue-600"
                      >
                        {bed}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Button */}
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mt-6">
                  <Search size={22} />
                  Search Properties
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}