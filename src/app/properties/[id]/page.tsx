import { Suspense } from "react";
import PropertyDetailsClient from "./PropertyDetailsClient";
import { Loader } from "@/src/components/ui";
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
        <main className="min-h-screen">
          <Loader text={PROPERTY_UI.LOADING_DETAILS} />
        </main>
      }
    >
      <PropertyDetails params={params} />
    </Suspense>
  );
}
