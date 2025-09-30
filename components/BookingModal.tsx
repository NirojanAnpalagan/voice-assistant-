
import React, { useState } from 'react';
import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (details: BookingDetails) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [details, setDetails] = useState<BookingDetails>({
    name: '',
    phone: '',
    email: '',
    eventDate: '',
    eventType: 'Wedding',
    package: 'Standard Plan',
    location: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(details);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-lg relative max-h-screen overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <i className="fas fa-times text-2xl"></i>
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-purple-300">Book a Consultation</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Full Name" value={details.name} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" placeholder="Email Address" value={details.email} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
            <input type="tel" name="phone" placeholder="Phone Number" value={details.phone} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <input type="date" name="eventDate" value={details.eventDate} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
             <select name="eventType" value={details.eventType} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>Wedding</option>
                <option>Pre-wedding Shoot</option>
                <option>Cultural Event</option>
                <option>Other</option>
            </select>
          </div>
          <select name="package" value={details.package} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option>Basic Plan</option>
            <option>Standard Plan</option>
            <option>Outstanding Plan</option>
            <option>Not Decided</option>
          </select>
          <input type="text" name="location" placeholder="Event Location (e.g., Jaffna)" value={details.location} onChange={handleChange} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
          <textarea name="notes" placeholder="Additional Notes..." value={details.notes} onChange={handleChange} rows={3} className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
          <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity">Submit Request</button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
