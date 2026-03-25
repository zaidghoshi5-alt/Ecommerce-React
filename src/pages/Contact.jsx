import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [status, setStatus] = useState({ loading: false, error: '', ok: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: false, error: '', ok: true });
    e.currentTarget.reset();
  };

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Contact Z‑Shop</h1>
        <p className="mt-2 text-gray-600">
          Questions about orders, products, or returns? Send a message and the team will respond shortly.
        </p>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact details */}
        <aside className="space-y-6">
          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">Store info</h2>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-red-600" />
                <span>Z‑Shop HQ, 221B Market Street, Bengaluru, KA 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-red-600" />
                <a href="tel:+911234567890" className="hover:text-red-600">+91 12345 67890</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-red-600" />
                <a href="mailto:support@zshop.example" className="hover:text-red-600">support@zshop.example</a>
              </li>
            </ul>
            <div className="mt-6">
              <iframe
                title="Z‑Shop location"
                className="w-full h-48 rounded-md border"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Bengaluru%20560001&output=embed"
              />
            </div>
          </div>

          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">Business hours</h3>
            <ul className="mt-3 text-gray-700">
              <li>Mon–Fri: 9:00 AM – 6:00 PM IST</li>
              <li>Sat: 10:00 AM – 4:00 PM IST</li>
              <li>Sun: Closed</li>
            </ul>
          </div>
        </aside>

        {/* Form */}
        <section className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-lg border border-gray-100 shadow-sm space-y-5"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="mt-1 w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="mt-1 w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Subject</label>
              <input
                name="subject"
                type="text"
                required
                placeholder="Order #12345 — inquiry"
                className="mt-1 w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                rows={6}
                required
                placeholder="How can we help?"
                className="mt-1 w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            {status.ok && <p className="text-sm text-green-600">Submitted</p>}

            <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded">
              Submit
            </button>
          </form>
        </section>
      </section>
    </main>
  );
};

export default Contact;
