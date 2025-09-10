import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Zap,
  Award,
  Clock,
  Shield,
  Users,
  Star,
  ArrowRight,
  Play,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Globe,
  HeadphonesIcon
} from 'lucide-react';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const controls = useAnimation();
  const heroRef = useRef(null);
  const inView = useInView(heroRef);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200
      }
    }
  };

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast Response',
      description: 'Average response time under 90 seconds. Our AI-powered routing system ensures your request reaches the right certified technician instantly.',
      gradient: 'from-blue-500 to-cyan-500',
      delay: 0.1
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Certified Experts',
      description: 'Industry-certified technicians with 15+ years experience. Continuous training on the latest appliance technologies and premium brands.',
      gradient: 'from-purple-500 to-pink-500',
      delay: 0.2
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Premium Support',
      description: 'Round-the-clock premium support with dedicated customer success managers. Emergency services for critical appliance failures.',
      gradient: 'from-green-500 to-emerald-500',
      delay: 0.3
    }
  ];

  const appliances = [
    { name: 'Smart TVs', icon: '📺', desc: 'Display & Audio Systems', count: '2.5K+ Fixed' },
    { name: 'Refrigerators', icon: '❄️', desc: 'Cooling & Freezing', count: '3.2K+ Fixed' },
    { name: 'Washing Machines', icon: '🔄', desc: 'Laundry Solutions', count: '1.8K+ Fixed' },
    { name: 'Microwaves', icon: '🔥', desc: 'Kitchen Appliances', count: '1.4K+ Fixed' },
    { name: 'Air Conditioners', icon: '🌬️', desc: 'Climate Control', count: '2.1K+ Fixed' },
    { name: 'Dishwashers', icon: '🍽️', desc: 'Kitchen Cleaning', count: '900+ Fixed' }
  ];

  const stats = [
    { 
      number: '50K+', 
      label: 'Happy Customers', 
      sublabel: 'Worldwide satisfaction',
      icon: <Users className="w-6 h-6" />
    },
    { 
      number: '99.9%', 
      label: 'Success Rate', 
      sublabel: 'First-time fix guarantee',
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    { 
      number: '< 90s', 
      label: 'Response Time', 
      sublabel: 'Industry-leading speed',
      icon: <Zap className="w-6 h-6" />
    },
    { 
      number: '4.9/5', 
      label: 'Customer Rating', 
      sublabel: 'Premium service quality',
      icon: <Star className="w-6 h-6" />
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'Absolutely incredible service! My premium refrigerator was fixed within hours. The technician was professional, knowledgeable, and even provided maintenance tips.',
      rating: 5,
      location: 'New York, NY'
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'We use Ayudai for all our office appliances. Their response time is unmatched, and the quality of service is consistently excellent. Highly recommended!',
      rating: 5,
      location: 'San Francisco, CA'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Property Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'Managing 50+ properties, I need reliable service. Ayudai has been our go-to for 3 years. Professional, fast, and they always get the job done right.',
      rating: 5,
      location: 'Austin, TX'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Content */}
        <motion.div 
          className="container-max relative z-10 text-center text-white"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Premium Home Care Service
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-hero font-black mb-8 tracking-tight"
          >
            Professional Home
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-300 animate-shimmer">
              Appliance Care
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90 leading-relaxed font-medium"
          >
            Experience white-glove service for your valuable appliances. 
            Expert diagnostics, premium parts, and unmatched customer satisfaction 
            - all backed by our industry-leading guarantee.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link 
              to="/request" 
              className="group bg-white text-purple-600 hover:text-purple-700 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3 min-w-[200px] justify-center"
            >
              <Zap className="w-5 h-5 group-hover:animate-bounce" />
              Get Expert Support
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="group bg-transparent border-2 border-white/30 backdrop-blur-sm text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-3 min-w-[200px] justify-center">
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-2">
                  <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 group-hover:bg-white/30 transition-all duration-300">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-black mb-1">{stat.number}</div>
                <div className="text-sm font-semibold opacity-90 mb-1">{stat.label}</div>
                <div className="text-xs opacity-70">{stat.sublabel}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50"></div>
        
        <div className="container-max relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
                <Shield className="w-4 h-4 mr-2" />
                Why Choose Ayudai
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-display font-bold text-secondary-900 mb-6"
            >
              Premium Service That
              <span className="text-gradient block">Sets Us Apart</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed"
            >
              Specialized expertise across all major appliance categories with certified technicians 
              trained on premium brands and cutting-edge technologies.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {appliances.map((appliance, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="group cursor-pointer"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/50 hover:border-primary-200 transition-all duration-300 hover:shadow-lg">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {appliance.icon}
                  </div>
                  <h3 className="font-bold text-secondary-900 mb-1 text-sm group-hover:text-primary-600 transition-colors">
                    {appliance.name}
                  </h3>
                  <p className="text-xs text-secondary-500 mb-2">{appliance.desc}</p>
                  <div className="text-xs font-semibold text-primary-600 bg-primary-50 rounded-full px-2 py-1">
                    {appliance.count}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-secondary-600 mb-6">Don't see your appliance? We service 50+ appliance types from all major brands.</p>
            <Link to="/request" className="btn btn-primary btn-lg group">
              <HeadphonesIcon className="w-5 h-5 group-hover:animate-pulse" />
              Get Support for Any Appliance
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 to-purple-50/30"></div>
        
        <div className="container-max relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
                <Star className="w-4 h-4 mr-2" />
                Customer Stories
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-display font-bold text-secondary-900 mb-6"
            >
              Trusted by Thousands of
              <span className="text-gradient block">Happy Customers</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed"
            >
              Don't just take our word for it. See what our customers say about their 
              premium service experience.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="card h-full p-8 relative">
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-primary-600 text-2xl font-serif">
                    "
                  </div>
                  
                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-secondary-700 leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  
                  {/* Customer Info */}
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-primary-100"
                    />
                    <div>
                      <div className="font-semibold text-secondary-900">{testimonial.name}</div>
                      <div className="text-sm text-secondary-500">{testimonial.role}</div>
                      <div className="text-xs text-secondary-400">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-secondary-600 mb-6">Join 50,000+ satisfied customers who trust Ayudai</p>
            <div className="flex justify-center items-center gap-2 text-sm text-secondary-500">
              <TrendingUp className="w-4 h-4" />
              <span>4.9/5 average rating from 12,000+ reviews</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        ></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>
        
        <div className="container-max relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto text-white"
          >
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Ready to Experience Premium Care?
              </span>
            </div>
            
            <h2 className="text-display font-bold mb-6">
              Transform Your Home
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-100">
                Experience Today
              </span>
            </h2>
            
            <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied customers who trust Ayudai for their premium appliance care. 
              Professional service, guaranteed results, unmatched satisfaction.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link 
                to="/request" 
                className="group bg-white text-purple-600 hover:text-purple-700 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3 min-w-[240px] justify-center"
              >
                <Zap className="w-5 h-5 group-hover:animate-bounce" />
                Start Your Service Request
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/login"
                className="group bg-transparent border-2 border-white/30 backdrop-blur-sm text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-3 min-w-[200px] justify-center"
              >
                <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Professional Portal
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">Licensed</div>
                <div className="text-sm opacity-80">& Insured</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">24/7</div>
                <div className="text-sm opacity-80">Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">Same-Day</div>
                <div className="text-sm opacity-80">Service</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">100%</div>
                <div className="text-sm opacity-80">Guaranteed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
