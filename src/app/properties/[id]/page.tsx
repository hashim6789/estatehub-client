
import { Suspense } from "react";
import PropertyDetailsClient from "./PropertyDetailsClient";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

// Reads the property ID from the URL.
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
            Loading property details...
          </p>
        </main>
      }
    >
      <PropertyDetails params={params} />
    </Suspense>
  );
}
