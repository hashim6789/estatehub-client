
import {
  ShieldCheck,
  Search,
  MessageCircle,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Listings",
    description:
      "Explore property listings with clear information and details.",
  },
  {
    icon: Search,
    title: "Easy Property Search",
    description:
      "Find properties based on location, price and property type.",
  },
  {
    icon: MessageCircle,
    title: "Direct Inquiries",
    description:
      "Contact property owners directly through our inquiry system.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Why Choose EstateHub?
          </h2>
          <p className="mt-3 text-gray-500">
            Everything you need to find your next property.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl bg-white p-8 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon size={30} />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
