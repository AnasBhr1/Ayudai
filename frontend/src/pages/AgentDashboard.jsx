import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AgentDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchRequests();
  }, [user, navigate]);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/requests', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:3001/api/requests/${id}`, 
        { status },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      fetchRequests();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredRequests = requests.filter(request => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending': 
        return { 
          className: 'status-pending', 
          label: 'Pending Review',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };
      case 'in_progress': 
        return { 
          className: 'status-progress', 
          label: 'In Progress',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )
        };
      case 'resolved': 
        return { 
          className: 'status-resolved', 
          label: 'Resolved',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )
        };
      default: 
        return { className: 'status-pending', label: status, icon: null };
    }
  };

  const getPriorityInfo = (priority) => {
    switch (priority) {
      case 'high': return { className: 'priority-high', label: 'High Priority' };
      case 'medium': return { className: 'priority-medium', label: 'Medium' };
      case 'low': return { className: 'priority-low', label: 'Low Priority' };
      default: return { className: 'priority-medium', label: priority };
    }
  };

  const stats = [
    {
      label: 'Total Requests',
      value: requests.length,
      change: '+12%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: 'In Progress',
      value: requests.filter(r => r.status === 'in_progress').length,
      change: '+8%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      label: 'Resolved',
      value: requests.filter(r => r.status === 'resolved').length,
      change: '+15%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const filterButtons = [
    { key: 'all', label: 'All Requests', count: requests.length },
    { key: 'pending', label: 'Pending', count: requests.filter(r => r.status === 'pending').length },
    { key: 'in_progress', label: 'In Progress', count: requests.filter(r => r.status === 'in_progress').length },
    { key: 'resolved', label: 'Resolved', count: requests.filter(r => r.status === 'resolved').length }
  ];

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center animate-in">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">Loading Dashboard</h2>
          <p className="text-secondary-600">Fetching your support requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 animate-in">
          <div>
            <h1 className="text-4xl font-bold text-secondary-900 mb-2">
              Welcome back, <span className="gradient-text">{user?.name}</span>
            </h1>
            <p className="text-lg text-secondary-600">
              Manage customer support requests with premium efficiency
            </p>
          </div>
          <div className="flex items-center space-x-4 mt-6 lg:mt-0">
            <button
              onClick={fetchRequests}
              className="btn-secondary group"
            >
              <svg className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
            <div className="flex items-center space-x-2 text-sm text-secondary-500">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <span>Live Updates</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="card group hover:shadow-glow transition-all duration-300 animate-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-secondary-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-secondary-900">{stat.value}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-success-600' : 'text-error-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-secondary-500">vs last week</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-8 animate-in" style={{animationDelay: '0.4s'}}>
          <div className="flex flex-wrap gap-3">
            {filterButtons.map((button) => (
              <button
                key={button.key}
                onClick={() => setFilter(button.key)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                  filter === button.key
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                    : 'bg-white text-secondary-700 hover:bg-secondary-50 border border-secondary-200'
                }`}
              >
                <span>{button.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  filter === button.key
                    ? 'bg-white/20 text-white'
                    : 'bg-secondary-100 text-secondary-600'
                }`}>
                  {button.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Requests Table */}
        <div className="card animate-in" style={{animationDelay: '0.6s'}}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-secondary-900">Support Requests</h2>
            <div className="flex items-center space-x-3">
              <span className="text-sm text-secondary-500">
                Showing {filteredRequests.length} of {requests.length} requests
              </span>
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">No requests found</h3>
              <p className="text-secondary-600">
                {filter === 'all' 
                  ? 'No support requests have been submitted yet.'
                  : `No ${filter.replace('_', ' ')} requests at the moment.`
                }
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-secondary-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-secondary-200">
                  <thead className="bg-secondary-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Device & Issue
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Priority
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-secondary-200">
                    {filteredRequests.map((request, index) => {
                      const statusInfo = getStatusInfo(request.status);
                      const priorityInfo = getPriorityInfo(request.priority);
                      
                      return (
                        <tr
                          key={request.id}
                          className="hover:bg-secondary-50 transition-colors duration-150 animate-slide-up"
                          style={{animationDelay: `${index * 0.05}s`}}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-semibold">
                                  {request.customerName?.charAt(0)?.toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-secondary-900">
                                  {request.customerName}
                                </div>
                                <div className="text-sm text-secondary-500">
                                  {request.customerEmail}
                                </div>
                                <div className="text-xs text-secondary-400">
                                  {request.customerPhone}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="text-sm font-semibold text-secondary-900 mb-1">
                                {request.deviceType}
                              </div>
                              <div className="text-sm text-secondary-600 max-w-xs">
                                {request.issueDescription?.length > 60
                                  ? `${request.issueDescription.substring(0, 60)}...`
                                  : request.issueDescription
                                }
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={priorityInfo.className}>
                              {priorityInfo.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`${statusInfo.className} flex items-center space-x-1`}>
                              {statusInfo.icon}
                              <span>{statusInfo.label}</span>
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-secondary-500">
                            {new Date(request.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <select
                                value={request.status}
                                onChange={(e) => updateStatus(request.id, e.target.value)}
                                className="text-sm border border-secondary-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                              >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                              </select>
                              <button
                                onClick={() => setSelectedRequest(request)}
                                className="p-2 text-secondary-400 hover:text-primary-600 transition-colors duration-200"
                                title="View Details"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Request Detail Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-secondary-900">Request Details</h3>
                  <button
                    onClick={() => setSelectedRequest(null)}
                    className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-secondary-900 mb-2">Customer Information</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Name:</span> {selectedRequest.customerName}</div>
                        <div><span className="font-medium">Email:</span> {selectedRequest.customerEmail}</div>
                        <div><span className="font-medium">Phone:</span> {selectedRequest.customerPhone}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-secondary-900 mb-2">Request Details</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Device:</span> {selectedRequest.deviceType}</div>
                        <div><span className="font-medium">Priority:</span> 
                          <span className={`ml-2 ${getPriorityInfo(selectedRequest.priority).className}`}>
                            {getPriorityInfo(selectedRequest.priority).label}
                          </span>
                        </div>
                        <div><span className="font-medium">Status:</span> 
                          <span className={`ml-2 ${getStatusInfo(selectedRequest.status).className}`}>
                            {getStatusInfo(selectedRequest.status).label}
                          </span>
                        </div>
                        <div><span className="font-medium">Submitted:</span> {new Date(selectedRequest.createdAt).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-secondary-900 mb-2">Issue Description</h4>
                    <div className="bg-secondary-50 rounded-xl p-4 text-sm text-secondary-700">
                      {selectedRequest.issueDescription}
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-3 pt-6 border-t border-secondary-200">
                    <button
                      onClick={() => setSelectedRequest(null)}
                      className="btn-secondary"
                    >
                      Close
                    </button>
                    <select
                      value={selectedRequest.status}
                      onChange={(e) => {
                        updateStatus(selectedRequest.id, e.target.value);
                        setSelectedRequest({...selectedRequest, status: e.target.value});
                      }}
                      className="input-field py-3"
                    >
                      <option value="pending">Mark as Pending</option>
                      <option value="in_progress">Mark as In Progress</option>
                      <option value="resolved">Mark as Resolved</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentDashboard;