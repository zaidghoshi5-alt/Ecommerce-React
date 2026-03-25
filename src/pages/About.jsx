import React from 'react';
import { FaFlag, FaLeaf, FaBolt, FaShieldAlt, FaUsers, FaStar } from 'react-icons/fa';
import logo from '../Assets/logo.png'; // adjust path

const About = () => {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 text-center">
        <div className="inline-flex items-center gap-3 justify-center">
          <img src={logo} alt="Z‑Shop" className="h-10 w-auto" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">About Z‑Shop</h1>
        </div>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Z‑Shop is an India‑first e‑commerce brand built to offer quality products at fair prices, with fast delivery and friendly support.
        </p>
      </section>

      {/* Brand story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900">Our story</h2>
          <p className="mt-3 text-gray-700">
            Founded in 2025, Z‑Shop started as a small storefront curating everyday essentials for friends and family in Bengaluru. What began as a passion for great value quickly grew into a community of shoppers who care about quality, speed, and service. Today, Z‑Shop brings the same promise to customers across India. 
          </p>
          <p className="mt-3 text-gray-700">
            The mission is simple: make online shopping delightful—clear pricing, dependable products, and support that actually helps.
          </p>
        </div>
        <aside className="p-6 rounded-lg border border-gray-100 shadow-sm bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">At a glance</h3>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>• Established: 2025</li>
            <li>• HQ: Bengaluru, India</li>
            <li>• Customers served: 10,000+ (and growing)</li>
            <li>• Categories: Home, Lifestyle, Electronics, Accessories</li>
          </ul>
        </aside>
      </section>

      {/* Mission and values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mission</h2>
            <p className="mt-3 text-gray-700">
              To deliver quality products with honest pricing and effortless customer experience.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Values</h2>
            <ul className="mt-3 space-y-2 text-gray-700">
              <li>• Customer first</li>
              <li>• Quality without compromise</li>
              <li>• Transparency and trust</li>
              <li>• Continuous improvement</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Z‑Shop (USPs) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <h2 className="text-2xl font-bold text-gray-900 text-center">Why shop with Z‑Shop</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 border border-gray-100 rounded-lg shadow-sm">
            <FaShieldAlt className="text-red-600 text-2xl" />
            <h3 className="mt-3 font-semibold text-gray-900">Quality assured</h3>
            <p className="text-gray-700">Curated products from trusted suppliers, checked for durability and performance.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-lg shadow-sm">
            <FaBolt className="text-red-600 text-2xl" />
            <h3 className="mt-3 font-semibold text-gray-900">Fast shipping</h3>
            <p className="text-gray-700">Priority dispatch and dependable delivery partners across major cities.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-lg shadow-sm">
            <FaLeaf className="text-red-600 text-2xl" />
            <h3 className="mt-3 font-semibold text-gray-900">Fair prices</h3>
            <p className="text-gray-700">Honest pricing with seasonal offers—no inflated MRPs or hidden fees.</p>
          </div>
          <div className="p-6 border border-gray-100 rounded-lg shadow-sm">
            <FaUsers className="text-red-600 text-2xl" />
            <h3 className="mt-3 font-semibold text-gray-900">Friendly support</h3>
            <p className="text-gray-700">Real people ready to help with orders, returns, and recommendations.</p>
          </div>
        </div>
      </section>

      {/* Milestones / Social proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="text-3xl font-extrabold text-gray-900">10k+</div>
            <div className="text-gray-600">Happy customers</div>
          </div>
          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="text-3xl font-extrabold text-gray-900">2k+</div>
            <div className="text-gray-600">Product SKUs</div>
          </div>
          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="text-3xl font-extrabold text-gray-900">4.7</div>
            <div className="text-gray-600">Average rating</div>
          </div>
          <div className="p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="text-3xl font-extrabold text-gray-900">48h</div>
            <div className="text-gray-600">Avg. delivery time</div>
          </div>
        </div>
      </section>

      {/* Team snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
        <h2 className="text-2xl font-bold text-gray-900 text-center">Meet the team</h2>
        <p className="mt-3 text-gray-700 text-center max-w-3xl mx-auto">
          A small, dedicated crew across operations, merchandising, and customer success—obsessed with making shopping better.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[{ name: 'Aarav', role: 'Operations' }, { name: 'Priya', role: 'Merchandising' }, { name: 'Rahul', role: 'Customer Success' }].map((m) => (
            <div key={m.name} className="p-6 border border-gray-100 rounded-lg shadow-sm text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold text-gray-700">
                {m.name}
              </div>
              <div className="mt-3 font-semibold text-gray-900">{m.name}</div>
              <div className="text-gray-600">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 text-center">
        <a
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700"
        >
          Start shopping
        </a>
        <p className="mt-2 text-gray-600">Discover new arrivals and exclusive deals curated weekly.</p>
      </section>
    </main>
  );
};

export default About;
