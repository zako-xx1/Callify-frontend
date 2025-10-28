import React from "react";
import { PaymentBanner } from "@/components";
import RequestForm from "./(components)/RequestForm";

const PaymentPage = () => {
  return (
    <>
      <PaymentBanner
        heading={"WRITE A REQUEST"}
        tagline={
          " Book 1-on-1 video calls with top experts, mentors, and influencers across various fields."
        }
      />
      <RequestForm />
    </>
  );
};

export default PaymentPage;
