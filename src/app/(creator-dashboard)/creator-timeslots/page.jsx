import React from "react";
import dynamic from "next/dynamic";
import { SectionLoader } from "@/app/(components)/Loader";

// Dynamically import the client component
const AvailabilityForm = dynamic(() => import("./(components)/AvailabilityForm"), {
  ssr: false,
  loading: () => <div><SectionLoader /></div>,
});

const Page = () => {
  return (
    <div className="min-h-screen">
      <AvailabilityForm />
    </div>
  );
};

export default Page;
