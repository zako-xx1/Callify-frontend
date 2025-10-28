import React from "react";
import dynamic from "next/dynamic";
import { SectionLoader } from "@/app/(components)/Loader";

// Dynamically import the client component
const CreatorProfileForm = dynamic(() => import("./(components)/creator-profileform"), {
  loading: () => <div><SectionLoader /></div>,
  ssr: false
});

const Page = () => {
  return <CreatorProfileForm />;
};

export default Page;
