import { ShieldCheck, Search, MessageCircle } from "lucide-react";
import { HOME_UI, HOME_FEATURES } from "@/src/constants";

const icons = { trusted: ShieldCheck, search: Search, inquiry: MessageCircle } as const;

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {HOME_UI.WHY_TITLE}
          </h2>
          <p className="mt-3 text-gray-500">
            {HOME_UI.WHY_SUBTITLE}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {HOME_FEATURES.map((feature) => {
            const Icon = icons[feature.key as keyof typeof icons];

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
