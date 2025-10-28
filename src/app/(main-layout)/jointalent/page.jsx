import { CTABtn } from "@/components"
import Marqueing from "@/components/Marqueing"
import Link from "next/link"
import dynamic from "next/dynamic"
import { SectionLoader } from "@/app/(components)/Loader";

const MultiStepForm = dynamic(() => import('./signupform2'), {
  loading: () => <div><SectionLoader /></div>,
  ssr: false
});


export default function TalentSignupForm() {
  return (
    <div className="min-h-screen ">
      {/* Header Section */}
      <div className="relative px-4 py-12 md:py-16 lg:py-20 bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]" style={{ background: "linear-gradient(180deg, rgba(237, 71, 255, 0.5) 0%, rgba(255, 255, 255, 0) 100%);" }}>
        <div className="mx-auto text-center">
          <p className="responsive-headings-text font-[700] mb-6 text-[#121212] font-akira-expanded" >JOIN AS TALENT</p>
          <p className="responsive-sub-headings-text mb-8 max-w-2xl mx-auto font-poppins leading-[170%] font-[400] text-[#000000]">
            Whether you&apos;re a coach, expert, creator, or entertainer CALLIFY is your platform to connect directly with your audience through one-on-one video calls.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href={'/explore-creator'}> <CTABtn text="Book a Call" bgColor="#ED47FF" border="border-none" textcolor="primary1" btnimage="/arrowbtn.svg" /></Link>
            <Link href={'/explore-creator'}>  <button className="underline decoration-solid underline-offset-0 decoration-[0px] decoration-skip-ink text-[18px] font-poppins leading-[120%] font-[500] text-[#000000]">
              Start Connecting
            </button></Link>
          </div>
        </div>
      </div>
      <Marqueing />
      <MultiStepForm />
    </div>
  )
}
