import React from "react";
import { CTA,  AuthHeader } from "@/components";
import Marqueing from "@/components/Marqueing";
import dynamic from "next/dynamic";
import { SectionLoader } from "@/app/(components)/Loader";
    const SignupForm = dynamic  (() => import('./(components)/SignupForm'), {
      loading: () => <div className="text-center py-10"><SectionLoader/></div>,
      ssr: false
    });
const SignupPage = () => {
  return (
    <>
      <AuthHeader
        heading={" JOIN CALLIFY"}
        tagline={ "Sign up in seconds and book calls with top experts and creators."}
        />
      <Marqueing/>
      <SignupForm />
      <CTA />
    </>
  );
};

export default SignupPage;
