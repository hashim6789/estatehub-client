import { Suspense } from "react";
import PropertyDetailsClient from "./PropertyDetailsClient";
import { PROPERTY_UI } from "@/src/constants";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function PropertyDetails({ params }: PageProps) {
  const { id } = await params;

  return <PropertyDetailsClient id={id} />;
}

export default function PropertyDetailsPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen p-10 text-center">
          <p className="text-gray-600">
            {PROPERTY_UI.LOADING_DETAILS}
          </p>
        </main>
      }
    >
      <PropertyDetails params={params} />
    </Suspense>
  );
}
