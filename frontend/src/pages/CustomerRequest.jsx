import React, { useState } from 'react';
import axios from 'axios';

const CustomerRequest = () => {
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
  const [error, setError] = useState('');

  const deviceTypes = [
    { value: 'TV', label: 'Smart TV / Television', icon: '📺' },
    { value: 'Refrigerator', label: 'Refrigerator / Freezer', icon: '❄️' },
    { value: 'Washing Machine', label: 'Washing Machine', icon: '🔄' },
    { value: 'Microwave', label: 'Microwave Oven', icon: '🔥' },
    { value: 'Air Conditioner', label: 'Air Conditioner', icon: '🌬️' },
    { value: 'Dishwasher', label: 'Dishwasher', icon: '🍽️' },
    { value: 'Dryer', label: 'Clothes Dryer', icon: '🌪️' },
    { value: 'Oven', label: 'Oven / Range', icon: '🔥' },
    { value: 'Other', label: 'Other Appliance', icon: '⚙️' }
  ];

  const priorityLevels = [
    { value: 'low', label: 'Low Priority', desc: 'Non-urgent, can wait 24-48 hours', color: 'text-gray-600' },
    { value: 'medium', label: 'Medium Priority', desc: 'Standard service, within 12 hours', color: 'text-orange-600' },
    { value: 'high', label: 'High Priority', desc: 'Urgent, requires immediate attention', color: 'text-red-600' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:3001/api/requests', formData);
      setSuccess(true);
      setFormData({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        deviceType: '',
        issueDescription: '',
        priority: 'medium'
      });
    } catch (err) {
      setError('Unable to submit your request. Please try again or contact support directly.');
      console.error('Error submitting request:', err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-20">
        <div className="container-max">
          <div className="max-w-2xl mx-auto">
            <div className="premium-card text-center animate-fadeInUp">
              <div className="success-checkmark"></div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Submitted Successfully!</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Thank you for choosing Ayudai Premium Support. Our expert team will review your 
                request and contact you within the next 2 hours with a comprehensive solution plan.
              </p>
              
              <div className="premium-card bg-blue-50 border-blue-200 p-6 mb-8 text-left">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  What happens next?
                </h3>
                <div className="space-y-3 text-sm text-blue-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span>Expert review and diagnostic assessment (within 15 minutes)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span>Direct contact via your preferred communication method</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span>Detailed solution plan with transparent pricing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span>Service scheduling at your convenience</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setSuccess(false)}
                  className="btn-primary"
                >
                  Submit Another Request
                </button>
                <Link to="/" className="btn-secondary">
                  Return to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="container-max">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fadeInUp">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium Support <span className="gradient-text">Request</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Submit your appliance support request and get connected with our certified experts. 
              Professional service, guaranteed satisfaction.
            </p>
          </div>

          <div className="premium-card animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            {error && (
              <div className="premium-card bg-red-50 border-red-200 p-6 mb-8 animate-slideIn">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <h3 className="text-red-800 font-medium mb-1">Submission Error</h3>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Contact Information</h3>
                  <p className="text-sm text-gray-600">Please provide your contact details for our support team.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="customerName"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      required
                      className="modern-input"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="customerEmail"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      required
                      className="modern-input"
                      placeholder="john.doe@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="customerPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="customerPhone"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    required
                    className="modern-input"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              {/* Device Information */}
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Appliance Details</h3>
                  <p className="text-sm text-gray-600">Tell us about the appliance that needs service.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Appliance Type *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {deviceTypes.map((device) => (
                      <label
                        key={device.value}
                        className={`selection-card ${
                          formData.deviceType === device.value ? 'selected' : ''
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
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{device.icon}</span>
                          <span className="text-sm font-medium text-gray-900">{device.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Priority Level
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {priorityLevels.map((level) => (
                      <label
                        key={level.value}
                        className={`selection-card ${
                          formData.priority === level.value ? 'selected' : ''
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
                        <div>
                          <span className={`font-medium text-sm ${level.color} block mb-1`}>
                            {level.label}
                          </span>
                          <span className="text-xs text-gray-500">{level.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Issue Description */}
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Issue Description</h3>
                  <p className="text-sm text-gray-600">Provide detailed information about the problem you're experiencing.</p>
                </div>

                <div>
                  <label htmlFor="issueDescription" className="block text-sm font-medium text-gray-700 mb-2">
                    Describe the problem in detail *
                  </label>
                  <textarea
                    id="issueDescription"
                    name="issueDescription"
                    value={formData.issueDescription}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="modern-input resize-none"
                    placeholder="Please provide a detailed description of the issue, including any error messages, unusual sounds, when the problem started, and what troubleshooting steps you may have already tried..."
                  />
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-sm text-gray-500">
                      The more details you provide, the better we can assist you.
                    </p>
                    <span className={`text-sm ${
                      formData.issueDescription.length >= 20 ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      {formData.issueDescription.length}/20 minimum
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-end">
                  <Link to="/" className="btn-secondary">
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={loading || formData.issueDescription.length < 20}
                    className={`btn-primary ${
                      loading || formData.issueDescription.length < 20
                        ? 'opacity-50 cursor-not-allowed' 
                        : ''
                    }`}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="loading-dots">
                          <div></div>
                          <div></div>
                          <div></div>
                        </div>
                        <span>Submitting Request...</span>
                      </div>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Submit Support Request
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="premium-card bg-blue-50 border-blue-200 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
              <div className="flex items-start space-x-4">
                <div className="premium-logo text-white text-sm flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">Response Time Guarantee</h4>
                  <p className="text-sm text-blue-800">
                    Our expert team responds to all support requests within 15 minutes during business hours, 
                    with 24/7 emergency support available.
                  </p>
                </div>
              </div>
            </div>

            <div className="premium-card bg-green-50 border-green-200 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
              <div className="flex items-start space-x-4">
                <div className="premium-logo bg-green-600 text-white text-sm flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-2">Satisfaction Guarantee</h4>
                  <p className="text-sm text-green-800">
                    100% satisfaction guaranteed with our premium support service. 
                    If you're not completely satisfied, we'll make it right.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerRequest;