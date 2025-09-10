import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import {
  User,
  Mail,
  Phone,
  Wrench,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  ArrowLeft,
  Send,
  Sparkles,
  Shield,
  Award,
  HeadphonesIcon
} from 'lucide-react';

const CustomerRequest = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deviceType: '',
    issueDescription: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const totalSteps = 4;

  const deviceTypes = [
    { 
      value: 'TV', 
      label: 'Smart TV / Television', 
      icon: '📺',
      description: 'Display, audio, connectivity issues',
      popular: true
    },
    { 
      value: 'Refrigerator', 
      label: 'Refrigerator / Freezer', 
      icon: '❄️',
      description: 'Cooling, ice maker, temperature control',
      popular: true
    },
    { 
      value: 'Washing Machine', 
      label: 'Washing Machine', 
      icon: '🔄',
      description: 'Washing, spinning, drainage issues',
      popular: true
    },
    { 
      value: 'Microwave', 
      label: 'Microwave Oven', 
      icon: '🔥',
      description: 'Heating, turntable, control panel'
    },
    { 
      value: 'Air Conditioner', 
      label: 'Air Conditioner', 
      icon: '🌬️',
      description: 'Cooling, heating, air quality'
    },
    { 
      value: 'Dishwasher', 
      label: 'Dishwasher', 
      icon: '🍽️',
      description: 'Cleaning, drying, water circulation'
    },
    { 
      value: 'Dryer', 
      label: 'Clothes Dryer', 
      icon: '🌪️',
      description: 'Drying, heating, lint removal'
    },
    { 
      value: 'Oven', 
      label: 'Oven / Range', 
      icon: '🔥',
      description: 'Baking, broiling, temperature control'
    },
    { 
      value: 'Other', 
      label: 'Other Appliance', 
      icon: '⚙️',
      description: 'Any other home appliance'
    }
  ];

  const priorityLevels = [
    { 
      value: 'low', 
      label: 'Low Priority', 
      desc: 'Non-urgent, can wait 24-48 hours',
      icon: <Clock className="w-5 h-5" />,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-50',
      borderColor: 'border-secondary-200'
    },
    { 
      value: 'medium', 
      label: 'Medium Priority', 
      desc: 'Standard service, within 12 hours',
      icon: <Zap className="w-5 h-5" />,
      color: 'text-warning-600',
      bgColor: 'bg-warning-50',
      borderColor: 'border-warning-200'
    },
    { 
      value: 'high', 
      label: 'High Priority', 
      desc: 'Urgent, requires immediate attention',
      icon: <AlertTriangle className="w-5 h-5" />,
      color: 'text-error-600',
      bgColor: 'bg-error-50',
      borderColor: 'border-error-200'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.customerName && formData.customerEmail && formData.customerPhone;
      case 2:
        return formData.deviceType;
      case 3:
        return formData.issueDescription.length >= 20;
      case 4:
        return formData.priority;
      default:
        return true;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('http://localhost:3001/api/requests', formData);
      setSuccess(true);
      toast.success('Request submitted successfully!');
    } catch (err) {
      toast.error('Failed to submit request. Please try again.');
      console.error('Error submitting request:', err);
    } finally {
      setLoading(false);
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="container-max">
          <div className="max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="card text-center"
            >
              {/* Success Animation */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-gradient-to-br from-success-500 to-success-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"
              >
                <CheckCircle2 className="w-10 h-10 text-white" />
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl font-bold text-secondary-900 mb-4"
              >
                Request Submitted Successfully!
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-secondary-600 mb-8 leading-relaxed max-w-2xl mx-auto"
              >
                Thank you for choosing Ayudai Premium Support. Our expert team will review your 
                request and contact you within the next <strong>2 hours</strong> with a comprehensive solution plan.
              </motion.p>
              
              {/* What's Next Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card bg-primary-50 border-primary-200 p-6 mb-8 text-left"
              >
                <h3 className="font-bold text-primary-900 mb-4 flex items-center text-lg">
                  <Sparkles className="w-5 h-5 mr-2" />
                  What happens next?
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    <div>
                      <div className="font-semibold text-primary-900 mb-1">Expert Review</div>
                      <div className="text-sm text-primary-800">Diagnostic assessment within 15 minutes</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    <div>
                      <div className="font-semibold text-primary-900 mb-1">Direct Contact</div>
                      <div className="text-sm text-primary-800">Call or message via preferred method</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    <div>
                      <div className="font-semibold text-primary-900 mb-1">Solution Plan</div>
                      <div className="text-sm text-primary-800">Detailed plan with transparent pricing</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">4</span>
                    </div>
                    <div>
                      <div className="font-semibold text-primary-900 mb-1">Service Scheduling</div>
                      <div className="text-sm text-primary-800">Convenient time that works for you</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={() => {
                    setSuccess(false);
                    setCurrentStep(1);
                    setFormData({
                      customerName: '',
                      customerEmail: '',
                      customerPhone: '',
                      deviceType: '',
                      issueDescription: '',
                      priority: 'medium'
                    });
                  }}
                  className="btn btn-primary group"
                >
                  <Send className="w-4 h-4 group-hover:animate-pulse" />
                  Submit Another Request
                </button>
                <Link to="/" className="btn btn-secondary">
                  <ArrowLeft className="w-4 h-4" />
                  Return to Home
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
          },
        }}
      />
      
      <div className="container-max">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
              <HeadphonesIcon className="w-4 h-4 mr-2" />
              Premium Support Request
            </span>
            <h1 className="text-display font-bold text-secondary-900 mb-6">
              Get Expert Help for Your
              <span className="text-gradient block">Premium Appliances</span>
            </h1>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto leading-relaxed">
              Our certified technicians are ready to diagnose and resolve your appliance issues 
              with professional service and guaranteed satisfaction.
            </p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-secondary-600">
                Step {currentStep} of {totalSteps}
              </div>
              <div className="text-sm font-medium text-secondary-600">
                {Math.round((currentStep / totalSteps) * 100)}% Complete
              </div>
            </div>
            <div className="w-full bg-secondary-200 rounded-full h-2 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {/* Step 1: Contact Information */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    variants={stepVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-secondary-900 mb-2 flex items-center">
                        <User className="w-6 h-6 mr-3 text-primary-600" />
                        Contact Information
                      </h3>
                      <p className="text-secondary-600">Please provide your contact details for our expert team.</p>
                    </div>

                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="input-group">
                          <label htmlFor="customerName" className="input-label">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="customerName"
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            required
                            className="input-field"
                            placeholder="John Doe"
                          />
                        </div>

                        <div className="input-group">
                          <label htmlFor="customerEmail" className="input-label">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="customerEmail"
                            name="customerEmail"
                            value={formData.customerEmail}
                            onChange={handleChange}
                            required
                            className="input-field"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="input-group">
                        <label htmlFor="customerPhone" className="input-label">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="customerPhone"
                          name="customerPhone"
                          value={formData.customerPhone}
                          onChange={handleChange}
                          required
                          className="input-field"
                          placeholder="+1 (555) 123-4567"
                        />
                        <div className="input-helper">
                          We'll use this number for immediate support and updates
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Device Selection */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    variants={stepVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-secondary-900 mb-2 flex items-center">
                        <Wrench className="w-6 h-6 mr-3 text-primary-600" />
                        Select Your Appliance
                      </h3>
                      <p className="text-secondary-600">Choose the appliance that needs professional service.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {deviceTypes.map((device) => (
                        <motion.label
                          key={device.value}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
                            formData.deviceType === device.value
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-secondary-200 bg-white hover:border-primary-300 hover:bg-primary-25'
                          }`}
                        >
                          <input
                            type="radio"
                            name="deviceType"
                            value={device.value}
                            checked={formData.deviceType === device.value}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          
                          {device.popular && (
                            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                              Popular
                            </div>
                          )}
                          
                          <div className="flex items-start space-x-3">
                            <div className="text-2xl">{device.icon}</div>
                            <div className="flex-1">
                              <div className="font-semibold text-secondary-900 mb-1">
                                {device.label}
                              </div>
                              <div className="text-sm text-secondary-500">
                                {device.description}
                              </div>
                            </div>
                          </div>
                          
                          {formData.deviceType === device.value && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-3 right-3 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                            >
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.label>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Issue Description */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    variants={stepVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-secondary-900 mb-2 flex items-center">
                        <MessageSquare className="w-6 h-6 mr-3 text-primary-600" />
                        Describe the Issue
                      </h3>
                      <p className="text-secondary-600">The more details you provide, the better we can help you.</p>
                    </div>

                    <div className="input-group">
                      <label htmlFor="issueDescription" className="input-label">
                        Detailed Issue Description *
                      </label>
                      <textarea
                        id="issueDescription"
                        name="issueDescription"
                        value={formData.issueDescription}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="input-field resize-none"
                        placeholder="Please describe the problem in detail. Include:&#10;• What exactly is happening?&#10;• When did it start?&#10;• Any error messages or sounds?&#10;• What troubleshooting have you already tried?"
                      />
                      <div className="flex justify-between items-center mt-2">
                        <div className="input-helper">
                          Include symptoms, error messages, and any troubleshooting already attempted
                        </div>
                        <div className={`text-sm font-medium ${
                          formData.issueDescription.length >= 20 ? 'text-success-600' : 'text-secondary-400'
                        }`}>
                          {formData.issueDescription.length}/20 minimum
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Priority Level */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    variants={stepVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-secondary-900 mb-2 flex items-center">
                        <AlertTriangle className="w-6 h-6 mr-3 text-primary-600" />
                        Priority Level
                      </h3>
                      <p className="text-secondary-600">Help us prioritize your request for optimal service delivery.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {priorityLevels.map((level) => (
                        <motion.label
                          key={level.value}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`cursor-pointer rounded-xl border-2 p-6 transition-all duration-200 ${
                            formData.priority === level.value
                              ? `${level.borderColor} ${level.bgColor}`
                              : 'border-secondary-200 bg-white hover:border-secondary-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="priority"
                            value={level.value}
                            checked={formData.priority === level.value}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          
                          <div className="text-center">
                            <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${level.bgColor} ${level.color}`}>
                              {level.icon}
                            </div>
                            <div className={`font-bold text-lg mb-2 ${level.color}`}>
                              {level.label}
                            </div>
                            <div className="text-sm text-secondary-600">
                              {level.desc}
                            </div>
                          </div>
                          
                          {formData.priority === level.value && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-3 right-3 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                            >
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.label>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-secondary-200">
                <div>
                  {currentStep > 1 && (
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      type="button"
                      onClick={handlePrevious}
                      className="btn btn-ghost group"
                    >
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      Previous
                    </motion.button>
                  )}
                </div>

                <div>
                  {currentStep < totalSteps ? (
                    <motion.button
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      type="button"
                      onClick={handleNext}
                      disabled={!validateStep(currentStep)}
                      className={`btn btn-primary group ${
                        !validateStep(currentStep) ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  ) : (
                    <motion.button
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      type="submit"
                      disabled={loading || !validateStep(currentStep)}
                      className={`btn btn-primary group ${
                        loading || !validateStep(currentStep) ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {loading ? (
                        <>
                          <div className="loading-dots mr-2">
                            <div></div>
                            <div></div>
                            <div></div>
                          </div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:animate-pulse" />
                          Submit Request
                        </>
                      )}
                    </motion.button>
                  )}
                </div>
              </div>
            </form>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            <div className="card bg-primary-50 border-primary-200 text-center p-6">
              <Shield className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h4 className="font-bold text-primary-900 mb-2">Secure & Private</h4>
              <p className="text-sm text-primary-800">Your information is protected with enterprise-grade security</p>
            </div>
            
            <div className="card bg-success-50 border-success-200 text-center p-6">
              <Award className="w-12 h-12 text-success-600 mx-auto mb-4" />
              <h4 className="font-bold text-success-900 mb-2">Certified Experts</h4>
              <p className="text-sm text-success-800">Licensed technicians with 15+ years of experience</p>
            </div>
            
            <div className="card bg-warning-50 border-warning-200 text-center p-6">
              <Clock className="w-12 h-12 text-warning-600 mx-auto mb-4" />
              <h4 className="font-bold text-warning-900 mb-2">Fast Response</h4>
              <p className="text-sm text-warning-800">Average response time under 2 hours guaranteed</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CustomerRequest; 