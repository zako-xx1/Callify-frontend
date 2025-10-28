'use client'
import Sidebar from "@/components/Sidebar";
import "../../../src/app/globals.css";
import dynamic from "next/dynamic";
import { useState } from "react";

const DynamicAdminNavbar = dynamic(() => import('@/components/Adminnavbar'), {
  ssr: false,
  loading: () => (
    <div className="h-20 bg-white border-b border-gray-200 animate-pulse">
      <div className="max-w-[1280px] mx-auto px-[10px] lg:px-[20px] h-full flex items-center justify-between">
        <div className="w-24 h-8 bg-gray-200 rounded"></div>
        <div className="w-8 h-8 bg-gray-200 rounded"></div>
      </div>
    </div>
  )
});
export default function RootLayout({ children }) {

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <>
      <div className="flex">
        {isMobileSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
            onClick={closeMobileSidebar}
            aria-label="Close sidebar"
          />
        )}
        <Sidebar isMobileSidebarOpen={isMobileSidebarOpen} onclose={closeMobileSidebar} />
        <div className="w-full">
          <DynamicAdminNavbar onToggleMobileSidebar={toggleMobileSidebar}
            isMobileSidebarOpen={isMobileSidebarOpen} />
          {children}
        </div>
      </div>
    </>
  );
}