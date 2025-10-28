import React from "react";
import dynamic from "next/dynamic";
import { SectionLoader } from "@/app/(components)/Loader";

// Dynamically import the client component
const Bookingsdetails = dynamic(() => import("./(components)/bookingsdetails"), {
  ssr: false,
  loading: () => <div><SectionLoader /></div>,
});

const Page = () => {
  return <Bookingsdetails />;
};

export default Page;
