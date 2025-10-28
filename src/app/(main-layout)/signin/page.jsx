import { SectionLoader } from "@/app/(components)/Loader";
import { CTA, Headline, AuthHeader } from "@/components";
// import SigninForm from "./(components)/SigninForm";
import Marqueing from "@/components/Marqueing";
import dynamic from "next/dynamic";
    const SigninForm = dynamic  (() => import('./(components)/SigninForm'), {
      loading: () => <div className="text-center py-10"><SectionLoader/></div>,
      ssr: false
    });
const Page = () => {
  return (
    <>
      <AuthHeader
        heading={"WELCOME BACK TO CALLIFY!"}
        tagline={"Signup in Seconds & Book Calls with Top Experts & Creators."}
      />
      <Marqueing />
      {/* <Headline /> */}
      <SigninForm />
      <CTA /> 
    </>
  );
};

export default Page;
