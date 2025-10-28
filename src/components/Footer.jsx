import Link from "next/link";
import Image from "next/image";
import { FaYoutube, FaTwitter } from "react-icons/fa";
import { FaInstagram,  FaTiktok } from "react-icons/fa6";
import Button from "./ui/Buttonn";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      href: "https://instagram.com/callifytv",   // client ke diye gaye link WhatsApp se confirm karna
      icon: FaInstagram,
      color: "hover:text-pink-500",
    },
    {
      href: "https://tiktok.com/callifytv",      // client ke diye gaye link WhatsApp se confirm karna
      icon: FaTiktok,
      color: "hover:text-black",
    },
    {
      href: "https://youtube.com/callifytv",
      icon: FaYoutube,
      color: "hover:text-red-600",
    },
    {
      href: "https://x.com/callifytv",
      icon: FaTwitter,
      color: "hover:text-blue-400",
    },

  ];

  return (
    <footer className="bg-primary1 text-white">
      <div className="lg:max-w-[1280px] max-w-[289px] mx-7  lg:mx-auto  lg:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand Info */}
          <div className="space-y-4 flex flex-col items-start text-left sm:text-left sm:items-start">
            <Image
              src="/callifyLogo.png"
              alt="Callify"
              width={100}
              height={100}
              className="rounded-md"
            />
            <p className="text-white text-sm text-[12px] lg:text-[14px]">
              Talk directly with experts, mentors, and creators in a seamless and interactive way. Join CALLIFY today!
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ href, icon: Icon, color }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary2 rounded-full p-2 "
                >
                  <Icon className={`text-primary1 ${color} transition-colors size-4`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links 1 (Hidden on mobile) */}
          <div className="hidden md:flex flex-col invisible">
            <h3 className="mb-4 text-lg font-semibold">MAIN PAGE</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="#" className="hover:text-primary transition-colors">About Us</Link>
              <Link href="#" className="hover:text-primary transition-colors">Our Team</Link>
              <Link href="#" className="hover:text-primary transition-colors">Careers</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact Us</Link>
              <Link href="#" className="hover:text-primary transition-colors">Blog</Link>
            </nav>
          </div>

          {/* Quick Links 2 */}
          <div className="flex flex-col">
            <h3 className="mb-4 lg:text-lg text-[16px] font-semibold">PAGES</h3>
            <nav className="flex flex-col space-y-2  text-[12px] lg:text-[14px]">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/explore-creator" className="hover:text-primary transition-colors">Explore Creators</Link>
              <Link href="/jointalent" className="hover:text-primary transition-colors">Join as Talent</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy & Policy</Link>
              <Link href="/terms-condition" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col">
            <h3 className="mb-4 text-lg font-semibold">GET IN TOUCH</h3>
            <p className="mb-3 text-white text-sm">
              Drop your email, our team will get back to you.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="text-primary2" size={16} />
                <p>team@callify.tv</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="text-primary2" size={16} />
                <p>+44 7709070192</p>
              </div>
              <Link href={'/contact'}>  <Button
                type="submit"
                className="bg-primary2 text-primary1 w-[234px]  lg:w-full  rounded-xl mt-5"
              >
                Get in Touch
              </Button></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#DEDDDD] py-4 mt-8 text-primary1 text-center text-sm">
        <p>Copyright © {new Date().getFullYear()}, CALLIFY. All rights reserved.</p>
      </div>
    </footer>
  );
}
