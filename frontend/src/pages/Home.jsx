import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast Response',
      description: 'Average response time under 2 minutes. Our expert routing system ensures your request reaches the right technician instantly.'
    },
    {
      icon: '🏆',
      title: 'Certified Experts',
      description: 'Industry-certified technicians with 10+ years experience. Continuous training on the latest appliance technologies.'
    },
    {
      icon: '🕒',
      title: '24/7 Availability',
      description: 'Round-the-clock support across all time zones. Emergency services available for critical appliance failures.'
    }
  ];

  const appliances = [
    { name: 'Smart TVs', icon: '📺', desc: 'Display & Audio Systems' },
    { name: 'Refrigerators', icon: '❄️', desc: 'Cooling & Freezing' },
    { name: 'Washing Machines', icon: '🔄', desc: 'Laundry Solutions' },
    { name: 'Microwaves', icon: '🔥', desc: 'Kitchen Appliances' },
    { name: 'Air Conditioners', icon: '🌬️', desc: 'Climate Control' },
    { name: 'Dishwashers', icon: '🍽️', desc: 'Kitchen Cleaning' }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '< 2min', label: 'Average Response' },
    { number: '4.9/5', label: 'Customer Rating' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient pt-32 pb-20 text-white relative">
        <div className="container-max text-center relative z-10">
          <div className="animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Premium Home
              <br />
              <span className="text-yellow-300">Appliance Care</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90 leading-relaxed">
              Experience professional service for your valuable appliances. Expert diagnostics, 
              premium parts, and unmatched customer satisfaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/request" className="btn-primary bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Get Expert Support
              </Link>
              <Link to="/login" className="btn-secondary bg-transparent border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Professional Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="gradient-text">Ayudai</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine cutting-edge technology with premium service standards to deliver exceptional appliance support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="premium-card animate-fadeInUp"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appliances Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Premium Appliance Support</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive care for your high-end appliances with specialized expertise in every category.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {appliances.map((appliance, index) => (
              <div 
                key={index} 
                className="appliance-card animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="appliance-icon">{appliance.icon}</span>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">{appliance.name}</h3>
                <p className="text-xs text-gray-500">{appliance.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="premium-card text-center max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white animate-fadeInUp">
            <h2 className="text-4xl font-bold mb-6">Ready for Premium Support?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Ayudai for their appliance care needs. 
              Professional service, guaranteed results.
            </p>
            <Link to="/request" className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Start Your Service Request
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;