"use client";
import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <div className="bg-white p-10 md:p-14 border border-neutral-200 w-full max-w-2xl mx-auto">
      <h3 className="text-2xl font-extrabold tracking-widest uppercase mb-8 font-sans text-center">Send Us a Message</h3>
      
      {status && (
        <div className={`p-4 mb-8 text-sm text-center ${status.includes('success') ? 'bg-green-50 text-green-800' : 'bg-neutral-50 text-neutral-800'}`}>
          {status}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label htmlFor="name" className="block text-xs font-bold tracking-[0.1em] uppercase text-neutral-500 mb-2">Name *</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required
              className="w-full border-b border-neutral-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-sm"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-bold tracking-[0.1em] uppercase text-neutral-500 mb-2">Email *</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required
              className="w-full border-b border-neutral-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-sm"
              placeholder="Your Email"
            />
          </div>
        </div>
        
        <div className="pt-2">
          <label htmlFor="phone" className="block text-xs font-bold tracking-[0.1em] uppercase text-neutral-500 mb-2">Phone</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            className="w-full border-b border-neutral-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-sm"
            placeholder="Your Phone Number"
          />
        </div>
        
        <div className="pt-2">
          <label htmlFor="message" className="block text-xs font-bold tracking-[0.1em] uppercase text-neutral-500 mb-2">Message *</label>
          <textarea 
            id="message" 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            required
            rows={4}
            className="w-full border-b border-neutral-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent resize-none text-sm"
            placeholder="How can we help you?"
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={status === 'Sending...'}
          className="w-full bg-black text-white text-xs font-bold tracking-[0.2em] uppercase py-5 hover:bg-neutral-800 transition-colors duration-300 disabled:bg-neutral-400 mt-8"
        >
          {status === 'Sending...' ? 'Sending...' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}
