
"use client";

import { useMemo, useState } from "react";
import PropertyCard, { Property } from "@/src/components/properties/PropertyCard";

const properties: Property[] = [
  {
    id: "1",
    title: "Modern Family Villa",
    location: "Thrissur, Kerala",
    price: 8500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
    type: "Villa",
  },
  {
    id: "2",
    title: "Luxury City Apartment",
    location: "Kochi, Kerala",
    price: 6200000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1600,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    type: "Apartment",
  },
  {
    id: "3",
    title: "Peaceful Independent House",
    location: "Calicut, Kerala",
    price: 5500000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1900,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    type: "House",
  },
  {
    id: "4",
    title: "Premium Garden Villa",
    location: "Thrissur, Kerala",
    price: 12000000,
    bedrooms: 5,
    bathrooms: 4,
    area: 3200,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    type: "Villa",
  },
  {
    id: "5",
    title: "Compact City Apartment",
    location: "Kochi, Kerala",
    price: 4200000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    type: "Apartment",
  },
  {
    id: "6",
    title: "Traditional Kerala Home",
    location: "Palakkad, Kerala",
    price: 4800000,
    bedrooms: 3,
    bathrooms: 2,
    area: 2100,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
    type: "House",
  },
  {
    id: "7",
    title: "Spacious Family Villa",
    location: "Kottayam, Kerala",
    price: 9500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f",
    type: "Villa",
  },
  {
    id: "8",
    title: "Modern Two Bedroom Flat",
    location: "Kannur, Kerala",
    price: 3900000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1050,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    type: "Apartment",
  },
];

const ITEMS_PER_PAGE = 6;

export default function PropertiesPage() {
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [type, setType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const filteredProperties = useMemo(() => {
    let result = properties.filter((property) => {
      const matchesLocation = property.location
        .toLowerCase()
        .includes(location.toLowerCase());

      const matchesMin =
        minPrice === "" || property.price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" || property.price <= Number(maxPrice);

      const matchesType = type === "" || property.type === type;

      const matchesBedrooms =
        bedrooms === "" ||
        property.bedrooms >= Number(bedrooms);

      return (
        matchesLocation &&
        matchesMin &&
        matchesMax &&
        matchesType &&
        matchesBedrooms
      );
    });

    if (sort === "low-to-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high-to-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [location, minPrice, maxPrice, type, bedrooms, sort]);

  const totalPages = Math.ceil(
    filteredProperties.length / ITEMS_PER_PAGE
  );

  const currentProperties = filteredProperties.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  function resetFilters() {
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setType("");
    setBedrooms("");
    setSort("newest");
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Explore Properties
          </h1>
          <p className="mt-2 text-gray-600">
            Find your perfect property in Kerala.
          </p>
        </div>

        {/* Filters */}
        <section className="mb-8 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">
            Search and Filter
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setPage(1);
              }}
              placeholder="Search city or location"
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
              placeholder="Minimum price (₹)"
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              placeholder="Maximum price (₹)"
              className="rounded-lg border p-3"
            />

            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border p-3"
            >
              <option value="">All property types</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
            </select>

            <select
              value={bedrooms}
              onChange={(e) => {
                setBedrooms(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border p-3"
            >
              <option value="">Any bedrooms</option>
              <option value="1">1+ bedrooms</option>
              <option value="2">2+ bedrooms</option>
              <option value="3">3+ bedrooms</option>
              <option value="4">4+ bedrooms</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border p-3"
            >
              <option value="newest">Newest first</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-gray-900 px-5 py-2 text-white hover:bg-gray-700"
          >
            Reset Filters
          </button>
        </section>

        {/* Results */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-gray-600">
            {filteredProperties.length} properties found
          </p>
        </div>

        {currentProperties.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {currentProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold">
              No properties found
            </h2>
            <p className="mt-2 text-gray-500">
              Try changing your search or filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm text-gray-700">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
