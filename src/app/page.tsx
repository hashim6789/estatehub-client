
import Hero from "@/src/components/home/Hero";
import Categories from "@/src/components/home/Categories";
import FeaturedProperties from "@/src/components/home/FeaturedProperties";
import WhyChooseUs from "@/src/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProperties />
      <WhyChooseUs />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-2xl bg-blue-700 px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">
            Ready to find your dream property?
          </h2>

          <p className="mt-4 text-blue-100">
            Start exploring properties today.
          </p>

          <a
            href="/properties"
            className="mt-7 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 hover:bg-gray-100"
          >
            Explore Properties
          </a>
        </div>
      </section>
    </>
  );
}
