import React, { useState } from 'react';
import { ContactPageFileUpload } from './ContactPageFileUpload';
import { ChevronDown } from 'lucide-react';

export const ContactPageForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    services: '',
    industry: '',
    timeline: '',
    budget: '',
    projectDesc: '',
    problem: '',
    tried: '',
    success: '',
    constraints: '',
    referral: '',
    consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry. We will be in touch soon!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <div className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm transition hover:shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Your Basic Information</h2>
        <div className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Name</label>
            <input 
              name="name" id="name" type="text" 
              placeholder="Your Full Name"
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.name} onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
            <input 
              name="email" id="email" type="email" 
              placeholder="email@example.com"
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.email} onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Phone Number</label>
            <input 
              name="phone" id="phone" type="tel" 
              placeholder="+1 (555) 123-4567"
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.phone} onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="company" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Company Name</label>
            <input 
              name="company" id="company" type="text" 
              placeholder="Your Company Inc."
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.company} onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="website" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Company Website</label>
            <input 
              name="website" id="website" type="url" 
              placeholder="https://www.yourcompany.com"
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={formData.website} onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent my-16"></div>

      {/* Project Details */}
      <div className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm transition hover:shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Project Details</h2>
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="block text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">What services are you interested in?</label>
            <div className="relative">
              <select 
                name="services"
                className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none pr-10"
                value={formData.services} onChange={handleChange}
              >
                <option value="">Select services</option>
                <option value="ai-ml">AI & Machine Learning</option>
                <option value="data-eng">Data Engineering</option>
                <option value="cloud-infra">Cloud Infrastructure</option>
                <option value="custom-software">Custom Software Development</option>
                <option value="devops">DevOps & MLOps</option>
                <option value="strategy">Strategy & Consulting</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">What's your primary industry?</label>
            <div className="relative">
              <select 
                name="industry"
                className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none pr-10"
                value={formData.industry} onChange={handleChange}
              >
                <option value="">Select industry</option>
                <option value="finance">Finance</option>
                <option value="healthcare">Healthcare</option>
                <option value="retail">Retail & E-commerce</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="tech">Technology</option>
                <option value="energy">Energy</option>
                <option value="other">Other</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="block text-xl font-semibold text-gray-900 dark:text-white">Project Timeline</label>
              <div className="relative">
                <select 
                  name="timeline"
                  className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none pr-10"
                  value={formData.timeline} onChange={handleChange}
                >
                  <option value="">Select timeline</option>
                  <option value="immediate">Immediately</option>
                  <option value="1-3m">1-3 Months</option>
                  <option value="3-6m">3-6 Months</option>
                  <option value="6m+">6+ Months</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-xl font-semibold text-gray-900 dark:text-white">Estimated Budget Range</label>
              <div className="relative">
                <select 
                  name="budget"
                  className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none pr-10"
                  value={formData.budget} onChange={handleChange}
                >
                  <option value="">Select range</option>
                  <option value="10-50k">$10k - $50k</option>
                  <option value="50-100k">$50k - $100k</option>
                  <option value="100k+">$100k+</option>
                  <option value="custom">Custom (Let's Discuss)</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">Tell us about your project</label>
            <textarea 
              name="projectDesc"
              className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none" 
              placeholder="Describe your project, objectives, and any initial ideas..." 
              rows={6}
              value={formData.projectDesc} onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* Understanding Your Challenge */}
      <div className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm transition hover:shadow-md">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-6">Understanding Your Challenge</h2>
        <div className="space-y-4">
          <input 
            name="problem" type="text"
            className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            placeholder="What problem are you trying to solve?" 
            value={formData.problem} onChange={handleChange}
          />
          <input 
            name="tried" type="text"
            className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            placeholder="What have you tried already?" 
            value={formData.tried} onChange={handleChange}
          />
          <input 
            name="success" type="text"
            className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            placeholder="What does success look like?" 
            value={formData.success} onChange={handleChange}
          />
          <input 
            name="constraints" type="text"
            className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
            placeholder="Any technical constraints we should know about?" 
            value={formData.constraints} onChange={handleChange}
          />
        </div>
      </div>

      {/* Referral */}
      <div className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm transition hover:shadow-md">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-6">How did you hear about us?</h2>
        <div className="relative">
          <select 
            name="referral"
            className="w-full bg-white dark:bg-input-dark border border-gray-300 dark:border-slate-700 rounded-md px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none pr-10"
            value={formData.referral} onChange={handleChange}
          >
            <option value="">Select an option</option>
            <option value="search-engine">Search Engine (Google, Bing, etc.)</option>
            <option value="social-media">Social Media (LinkedIn, Twitter, etc.)</option>
            <option value="referral">Referral (Friend, Colleague)</option>
            <option value="event">Industry Event/Webinar</option>
            <option value="article">News/Article/Blog</option>
            <option value="other">Other</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
        </div>
      </div>

      {/* File Upload */}
      <ContactPageFileUpload />

      {/* Submit Section */}
      <div className="pt-8 space-y-8">
        <div className="flex items-start gap-3">
          <input 
            name="consent" id="consent" type="checkbox" 
            className="mt-1 w-5 h-5 rounded border-gray-300 bg-white dark:bg-transparent dark:border-gray-500 text-blue-600 focus:ring-blue-500"
            checked={formData.consent} onChange={handleCheckboxChange}
          />
          <label htmlFor="consent" className="text-sm text-gray-600 dark:text-gray-300 cursor-pointer select-none">
            I agree to BlueBuck's privacy policy and consent to being contacted about this inquiry.*
          </label>
        </div>
        <div className="flex flex-col items-center">
          <button 
            type="submit"
            className="w-full md:w-64 bg-blue-600 text-white dark:bg-white dark:text-black font-bold text-lg py-3 px-8 rounded-md shadow-lg hover:bg-blue-700 dark:hover:bg-gray-200 transition transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Submit Project Inquiry
          </button>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
            Your information is secure. We never share or sell your data. NDA available upon request.
          </p>
        </div>
      </div>
    </form>
  );
};