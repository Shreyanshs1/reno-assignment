'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchoolPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmissionStatus(null);
    
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        if (key === 'image') {
            formData.append(key, data.image[0]); // Append the file itself
        } else {
            formData.append(key, data[key]);
        }
    });

    try {
      const response = await fetch('/api/schools', {
        method: 'POST',
        body: formData, // No 'Content-Type' header, browser sets it for FormData
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      await response.json();
      setSubmissionStatus({ success: true, message: 'School added successfully!' });
      reset(); // Reset form fields after successful submission
    } catch (error) {
      setSubmissionStatus({ success: false, message: 'Failed to add school. Please try again.' });
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6 md:p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Add a New School</h1>
        
        {submissionStatus && (
          <div className={`p-4 mb-4 rounded-md text-center ${submissionStatus.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {submissionStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* School Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">School Name</label>
              <input
                id="name"
                type="text"
                {...register('name', { required: 'School name is required' })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Contact Number</label>
              <input
                id="contact"
                type="tel"
                {...register('contact', { required: 'Contact number is required' })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900"
              />
              {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact.message}</p>}
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
              <input
                id="address"
                type="text"
                {...register('address', { required: 'Address is required' })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900"
              />
              {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
            </div>
            
            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
              <input
                id="city"
                type="text"
                {...register('city', { required: 'City is required' })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900"
              />
              {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
            </div>

            {/* State */}
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
              <input
                id="state"
                type="text"
                {...register('state', { required: 'State is required' })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900"
              />
              {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>}
            </div>
            
            {/* Email */}
            <div className="md:col-span-2">
              <label htmlFor="email_id" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                id="email_id"
                type="email"
                {...register('email_id', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Entered value does not match email format'
                  }
                })}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900"
              />
              {errors.email_id && <p className="mt-1 text-sm text-red-600">{errors.email_id.message}</p>}
            </div>

            {/* Image Upload */}
            <div className="md:col-span-2">
              <label htmlFor="image" className="block text-sm font-medium text-gray-700">School Image</label>
              <input
                id="image"
                type="file"
                accept="image/*"
                {...register('image', { required: 'School image is required' })}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
              />
              {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>}
            </div>
          </div>
          
          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
            >
              {isSubmitting ? 'Submitting...' : 'Add School'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}