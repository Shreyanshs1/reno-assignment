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
    Object.keys(data).forEach((key) => {
      if (key === 'image') {
        formData.append(key, data.image[0]);
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      const response = await fetch('/api/schools', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Network response was not ok');

      await response.json();
      setSubmissionStatus({ success: true, message: 'School added successfully!' });
      reset();
    } catch (error) {
      console.error('Submission error:', error);
      setSubmissionStatus({ success: false, message: 'Failed to add school. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-50 to-gray-50 font-[Quicksand] text-gray-800 p-6 relative overflow-hidden">
      
      {/* Subtle background glow orbs */}
      <div className="absolute top-0 left-0 w-60 h-60 bg-indigo-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-300/30 rounded-full blur-3xl"></div>

      {/* Form container with glass effect */}
      <div className="relative z-10 w-full max-w-2xl p-10 bg-white/40 border border-indigo-200/30 rounded-2xl shadow-[0_8px_32px_rgba(44,62,80,0.12)] backdrop-blur-lg">
        <h1 className="text-4xl font-extrabold text-indigo-600 text-center mb-6 drop-shadow-sm tracking-wide">
          Add a New School
        </h1>

        {submissionStatus && (
          <div
            className={`p-4 mb-6 rounded-xl text-center font-semibold ${
              submissionStatus.success
                ? 'bg-green-100 text-green-700 border border-green-200'
                : 'bg-red-100 text-red-700 border border-red-200'
            }`}
          >
            {submissionStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* School Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-indigo-600">
                School Name
              </label>
              <input
                id="name"
                type="text"
                {...register('name', { required: 'School name is required' })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter school name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contact" className="block text-sm font-semibold text-indigo-600">
                Contact Number
              </label>
              <input
                id="contact"
                type="tel"
                {...register('contact', { required: 'Contact number is required' })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter contact number"
              />
              {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact.message}</p>}
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label htmlFor="address" className="block text-sm font-semibold text-indigo-600">
                Address
              </label>
              <input
                id="address"
                type="text"
                {...register('address', { required: 'Address is required' })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter school address"
              />
              {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-semibold text-indigo-600">
                City
              </label>
              <input
                id="city"
                type="text"
                {...register('city', { required: 'City is required' })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter city"
              />
              {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
            </div>

            {/* State */}
            <div>
              <label htmlFor="state" className="block text-sm font-semibold text-indigo-600">
                State
              </label>
              <input
                id="state"
                type="text"
                {...register('state', { required: 'State is required' })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter state"
              />
              {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label htmlFor="email_id" className="block text-sm font-semibold text-indigo-600">
                Email Address
              </label>
              <input
                id="email_id"
                type="email"
                {...register('email_id', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Entered value does not match email format',
                  },
                })}
                className="mt-2 w-full rounded-xl border border-indigo-100 bg-white/70 px-4 py-2.5 text-gray-900 shadow-sm focus:border-indigo-400 focus:ring focus:ring-indigo-100 placeholder-gray-400 backdrop-blur-sm"
                placeholder="Enter school email"
              />
              {errors.email_id && <p className="mt-1 text-sm text-red-600">{errors.email_id.message}</p>}
            </div>

            {/* Image Upload */}
            <div className="md:col-span-2">
              <label htmlFor="image" className="block text-sm font-semibold text-indigo-600">
                School Image
              </label>
              <input
                id="image"
                type="file"
                accept="image/*"
                {...register('image', { required: 'School image is required' })}
                className="mt-2 w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-indigo-100 file:text-indigo-600 hover:file:bg-indigo-200 transition-all"
              />
              {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>}
            </div>
          </div>

          <div className="mt-10">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Add School'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
