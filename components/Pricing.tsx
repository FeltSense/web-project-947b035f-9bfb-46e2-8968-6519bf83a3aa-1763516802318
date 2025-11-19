import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const pricingTiers = [
    {
      name: 'Starter',
      description: 'Perfect for first-time buyers',
      price: '$2,500',
      period: 'per property',
      features: [
        'Professional property listing',
        'HD photography included',
        'MLS listing service',
        'Basic marketing package',
        'Email support',
        '30-day listing duration',
        'Virtual tour option',
        'Open house coordination'
      ],
      buttonText: 'Get Started',
      popular: false
    },
    {
      name: 'Professional',
      description: 'Most popular for sellers',
      price: '$4,500',
      period: 'per property',
      features: [
        'Everything in Starter',
        'Premium photography & drone shots',
        'Featured MLS placement',
        'Advanced marketing package',
        'Dedicated agent support',
        '60-day listing duration',
        '3D virtual tours included',
        'Staging consultation',
        'Social media promotion',
        'Print advertising',
        'Broker network access',
        'Market analysis report'
      ],
      buttonText: 'Get Started',
      popular: true
    },
    {
      name: 'Luxury',
      description: 'For premium properties',
      price: '$7,500',
      period: 'per property',
      features: [
        'Everything in Professional',
        'Cinematic video production',
        'Premium featured placement',
        'Luxury marketing campaign',
        'Concierge-level support',
        '90-day listing duration',
        'Interactive floor plans',
        'Professional staging included',
        'International marketing',
        'Luxury magazine features',
        'Private network access',
        'Exclusive buyer matching',
        'Property website creation',
        'PR & media outreach'
      ],
      buttonText: 'Get Started',
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Transparent Pricing for Exceptional Service
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect package to showcase your property and maximize your return
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg p-8 flex flex-col relative transition-all duration-300 hover:shadow-2xl ${
                tier.popular ? 'border-2 border-blue-600 transform md:scale-105' : 'border border-gray-200'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600">{tier.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                  <span className="text-gray-600 ml-2">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  tier.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    : 'bg-gray-900 hover:bg-gray-800 text-white shadow-md hover:shadow-lg'
                }`}
              >
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            All packages include our satisfaction guarantee and expert guidance
          </p>
          <p className="text-sm text-gray-500">
            Custom packages available for portfolio properties and commercial real estate
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;