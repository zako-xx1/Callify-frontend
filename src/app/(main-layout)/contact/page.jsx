import React from "react";
import { CTA, Headline, AuthHeader } from "@/components";
import ContactForm from "./(components)/ContactForm";
import Marqueing from "@/components/Marqueing";

const ContactPage = () => {
  return (
    <>
      <AuthHeader
        heading={"CONTACT CALLIFY SUPPORT"}
        tagline={"Need Assistance? Our Team Is Here To Help!"}
        cta={"Start Chat Now"}
        goto={'contact-form'}
      />
      {/* <Headline /> */}
      <Marqueing />
      <ContactForm />
      <CTA />
    </>
  );
};

export default ContactPage;
