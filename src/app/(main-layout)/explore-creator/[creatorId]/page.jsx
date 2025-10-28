'use client'
import React from "react";
import CreatorHeroSection from "./(components)/CreatorHeroSection";
import { CTA, HeroSection } from "@/components";
import BookingSection from "./(components)/BookingSection";
import MainBanner from "../../../(components)/MainBanner";
import './creator-detail.css'
import Marqueing from "@/components/Marqueing";
import { useParams } from "next/navigation";
import { useGetCreatorById } from "../queries";
const CreatorDetailPage = () => {
  const params = useParams();
  const creatorId = params.creatorId;
  const { data, isLoading, error } = useGetCreatorById({ id: creatorId })
  console.log(data, "on frontend data");
  
  return (
    <>
      <MainBanner name={data?.data?.name} />
      <Marqueing />
      <CreatorHeroSection
        heading={`ABOUT ${data?.data?.name}`}
        para1={`${data?.data?.bio}`
        }
        imgPc={data?.data?.profilePicture}
        imgMob={data?.data?.profilePicture}

      />
      <BookingSection name={data?.data?.name} data={data?.data} creatorId={creatorId} />
      <CTA />
    </>
  );
};

export default CreatorDetailPage;
