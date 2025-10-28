import "@/app/globals.css";

import Navigation from "@/components/Navbar";
import { Footer } from "@/components";
import dynamic from 'next/dynamic';

// Dynamic import the Navbar with no SSR
// const DynamicNavbar = dynamic(() => import('@/components/Navbar'), {
//   ssr: false,
//   loading: () => (
//     <div className="h-20 bg-white border-b border-gray-200 animate-pulse">
//       <div className="max-w-[1280px] mx-auto px-[10px] lg:px-[20px] h-full flex items-center justify-between">
//         <div className="w-24 h-8 bg-gray-200 rounded"></div>
//         <div className="hidden sm:flex gap-4">
//           <div className="w-16 h-6 bg-gray-200 rounded"></div>
//           <div className="w-20 h-6 bg-gray-200 rounded"></div>
//           <div className="w-24 h-6 bg-gray-200 rounded"></div>
//         </div>
//         <div className="flex gap-4">
//           <div className="w-64 h-8 bg-gray-200 rounded"></div>
//           <div className="w-8 h-8 bg-gray-200 rounded"></div>
//         </div>
//       </div>
//     </div>
//   )
// });
export default function MainLayout({ children }) {
    return (
        <>
            <Navigation />
            {children}
            <Footer />
        </>
    );
}