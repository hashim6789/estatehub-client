
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

interface PropertyDetailsClientProps {
  id: string;
}

const sampleProperty = {
  id: "1",
  title: "Modern Family Villa",
  location: "Thrissur, Kerala, India",
  price: 8500000,
  bedrooms: 4,
  bathrooms: 3,
  area: 2400,
  type: "Villa",
  image:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
  description:
    "A beautiful modern family villa with spacious rooms, a comfortable living area, and a peaceful residential location. Ideal for families looking for a quality home.",
  owner: "Property Owner",
  phone: "+91 98765 43210",
};

export default function PropertyDetailsClient({
  id,
}: PropertyDetailsClientProps) {
  const [submitted, setSubmitted] = useState(false);

  const property = sampleProperty;

  // Check whether the requested property exists.
  if (id !== property.id) {
    return (
      <main className="mx-auto max-w-4xl p-10 text-center">
        <h1 className="text-2xl font-bold">
          Property not found
        </h1>

        <Link
          href="/properties"
          className="mt-4 inline-block text-blue-600 hover:underline"
        >
          Back to properties
        </Link>
      </main>
    );
  }

  // Handle inquiry form submission.
  function handleInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Back to properties */}
        <Link
          href="/properties"
          className="mb-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to properties
        </Link>

        {/* Property image */}
        <img
          src={property.image}
          alt={property.title}
          className="h-72 w-full rounded-xl object-cover sm:h-96"
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">

          {/* Left side: Property information */}
          <section className="space-y-6 lg:col-span-2">

            {/* Property title and price */}
            <div>
              <p className="text-sm font-medium text-blue-600">
                {property.type}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {property.title}
              </h1>

              <p className="mt-2 text-gray-600">
                {property.location}
              </p>

              <p className="mt-4 text-3xl font-bold text-blue-700">
                ₹{property.price.toLocaleString("en-IN")}
              </p>
            </div>

            {/* Property specifications */}
            <div className="grid grid-cols-3 gap-3 rounded-xl bg-white p-5 shadow-sm">
              <div>
                <p className="text-2xl font-bold">
                  {property.bedrooms}
                </p>
                <p className="text-sm text-gray-500">
                  Bedrooms
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">
                  {property.bathrooms}
                </p>
                <p className="text-sm text-gray-500">
                  Bathrooms
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">
                  {property.area}
                </p>
                <p className="text-sm text-gray-500">
                  Sq. ft.
                </p>
              </div>
            </div>

            {/* Property description */}
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-semibold">
                Description
              </h2>

              <p className="leading-7 text-gray-600">
                {property.description}
              </p>
            </section>

            {/* Owner information */}
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-semibold">
                Owner Information
              </h2>

              <p className="text-gray-700">
                {property.owner}
              </p>

              <p className="mt-1 text-gray-600">
                {property.phone}
              </p>
            </section>
          </section>

          {/* Right side: Inquiry form */}
          <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              Send an Inquiry
            </h2>

            {submitted ? (
              <p className="rounded-lg bg-green-50 p-4 text-green-700">
                Your inquiry has been submitted successfully!
              </p>
            ) : (
              <form
                onSubmit={handleInquiry}
                className="space-y-4"
              >
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  className="w-full rounded-lg border p-3"
                />

                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="w-full rounded-lg border p-3"
                />

                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="I'm interested in this property..."
                  className="w-full rounded-lg border p-3"
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </aside>
        </div>

        {/* Similar properties */}
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">
            Similar Properties
          </h2>

          <p className="text-gray-600">
            Similar property recommendations will appear here
            when connected to the backend.
          </p>

          <Link
            href="/properties"
            className="mt-3 inline-block text-blue-600 hover:underline"
          >
            Explore all properties →
          </Link>
        </section>
      </div>
    </main>
  );
}
