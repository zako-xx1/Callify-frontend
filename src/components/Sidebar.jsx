'use client'


import { LogOut, X } from 'lucide-react'
import React, { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation';
import useAuthStore from '@/store/authStore';
import Link from 'next/link';

const Sidebar = ({ isMobileSidebarOpen, onclose}) => {
  const router = useRouter();
  const pathname = usePathname();
  const handleNavigation = (route)=>{
    router.push(route)
  }
  // Determine which nav items to show based on route
  let navItems = [
    { label: 'Bookings', route: '/user-bookings' },
    // { label: 'Profile', route: '/user-profile' },
    { label: 'Support', route: '/user-support' },
  ];
  if (pathname && (pathname.includes('bookings-schedule') || pathname.includes('creator-profile')|| pathname.includes('creator-timeslots'))) {
    navItems = [
      { label: 'Bookings Schedule', route: '/bookings-schedule' },
      { label: 'Profile', route: '/creator-profile' },
      { label: 'Time Slots', route: '/creator-timeslots' },
    ];
  }
  else if (pathname && (pathname.includes('admin-dashboard-overview') || pathname.includes('admin-dashboard-creators')) || pathname.includes('admin-dashboard-users') || pathname.includes('admin-dashboard-faqs') || pathname.includes('admin-dashboard-contactQueries')) {
    navItems = [
      { label: 'Dashboard', route: '/admin-dashboard-overview' },
      { label: 'Creators', route: '/admin-dashboard-creators' },
      { label: 'Users', route: '/admin-dashboard-users' },
      { label: 'FAQs', route: '/admin-dashboard-faqs' },
      { label: 'Contact Queries', route: '/admin-dashboard-contactQueries' },
    ];
  }
const logout = useAuthStore((state) => state.logout);
  const handleLogout = () => {
    logout();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
    }
    router.push('/signin');
  };

  // Set active tab based on current route
  const getActiveLabel = () => {
    // For admin dashboard, match the longest route prefix
    if (pathname && pathname.startsWith('/admin-dashboard-overview')) {
      let matched = navItems[0];
      for (const item of navItems) {
        if (pathname.startsWith(item.route) && item.route.length > matched.route.length) {
          matched = item;
        }
      }
      return matched.label;
    }
    // For other routes, match if pathname starts with the navItem route
    const found = navItems.find(item => pathname && pathname.startsWith(item.route));
    return found ? found.label : navItems[0].label;
  };
  const active = getActiveLabel();
  console.log(isMobileSidebarOpen, "is Open");

  return (
    <>
      <div className="hidden lg:block lg:w-[280px] h-screen flex-shrink-0">
        <aside className="fixed top-0 left-0 h-screen w-[280px] bg-[#333333] shadow-lg flex flex-col justify-between z-50">
          {/* Upper section: Logo and nav buttons */}
          <div>
            <div className="flex items-center justify-center h-[80px]  border-gray-200 ">
              {/* Replace with your logo image if needed */}
              <Link href={'/'}>
              <img src="/3d logo.png" alt="Logo" className="h-10 w-auto" />
              </Link>
            </div>
            <nav className="flex flex-col gap-2 mt-2 px-6">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    if (item.route) {
                      router.push(item.route);
                    }
                  }}
                  className={`py-3 px-4 rounded-[10px] text-left font-semibold transition
                ${active === item.label ? 'bg-[#ED47FF] text-white' : 'bg-[#FFFFFF4D] text-white'}
              `}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          {/* Bottom section: Logout button */}
          <div className="mb-3 px-6">
            <button onClick={handleLogout} className="w-[240px] h-[42px] py-3 px-4 rounded-[10px] font-semibold text-white bg-[#040404] flex items-center justify-start gap-2 transition hover:bg-[#ED47FF] focus:outline-none focus:ring-2 focus:ring-pink-400">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </aside>
      </div>

      <aside className={`
        lg:hidden fixed top-0 left-0 h-full w-[280px] bg-[#333333] shadow-2xl flex flex-col justify-between z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div onClick={() => onclose()} className='absolute top-2 right-2'>
          <X size={20} className='cursor-pointer' color='white' />
        </div>
        <div>
          <div className="flex items-center justify-center h-[80px] border-gray-200">
            <img src="/3d logo.png" alt="Logo" className="h-10 w-auto" />
          </div>
          <nav className="flex flex-col gap-2 mt-2 px-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.route)}
                className={`py-3 px-4 rounded-[10px] text-left font-semibold transition
                  ${active === item.label ? 'bg-[#ED47FF] text-white' : 'bg-[#FFFFFF4D] text-white'}
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        {/* Bottom section: Logout button */}
        <div className="mb-3 px-6">
          <button className="w-[240px] h-[42px] py-3 px-4 rounded-[10px] font-semibold text-white bg-[#040404] flex items-center justify-start gap-2 transition hover:bg-[#ED47FF] focus:outline-none focus:ring-2 focus:ring-pink-400">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar

