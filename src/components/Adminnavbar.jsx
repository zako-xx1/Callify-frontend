'use client';

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
} from "@heroui/react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { RiHome4Line, RiLogoutBoxRLine, RiMenu3Fill } from "react-icons/ri";
import useAuthStore from "@/store/authStore";
import { FaHamburger } from "react-icons/fa";
import { BsMenuButton } from "react-icons/bs";

const suggestions = [
  { title: "Creator One", description: "Expert in digital art" },
  { title: "Cool Art", description: "Modern and abstract pieces" },
  { title: "Cinematic Creator", description: "Film and video specialist" },
  { title: "Comic Zone", description: "Comics and illustrations" },
  { title: "Curation Studio", description: "Curated creative works" },
  { title: "Artist Collective", description: "Group of talented artists" },
  { title: "Creative Minds", description: "Innovative creators" },
  { title: "Craft Vision", description: "Handmade and craftwork" },
];

export const SearchIcon = ({ size = 24, strokeWidth = 1.5, width, height, ...props }) => (
  <svg
    aria-hidden="true"
    fill="none"
    focusable="false"
    height={height || size}
    role="presentation"
    viewBox="0 0 24 24"
    width={width || size}
    {...props}
  >
    <path
      d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
    <path
      d="M22 22L20 20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  </svg>
);

const Adminnavbar = ({ username = "Username", onToggleMobileSidebar, isMobileSidebarOpen }) => {
  const [searchValue, setSearchValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  // Dynamic left text logic
  let leftText = "";
  if (pathname.includes("user-profile")) {
    leftText = "Update Profile";
  } else if (pathname.includes("user-support")) {
    leftText = "Support";
  } else if (pathname.includes("user-bookings")) {
    leftText = `Hello ${username}`;
  }

  else if (pathname.includes("bookings-schedule")) {
    leftText = `Hello Creator name`;
  }


  else if (pathname.includes("creator-profile")) {
    leftText = `Update Creator Profile`;
  }



  else if (pathname.includes("dashboard-overview")) {
    leftText = `Welcome, Admin 👋`;
  }

  else if (pathname.includes("users")) {
    leftText = `Welcome, Admin 👋`;
  }
  else if (pathname.includes("faqs")) {
    leftText = `Welcome, Admin 👋`;
  }
  else if (pathname.includes("allcreators")) {
    leftText = `Welcome, Admin 👋`;
  }

  else if (pathname.includes("contact-queries")) {
    leftText = `Welcome, Admin 👋`;
  }

  else {
    leftText = "Dashboard";
  }

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (value.length > 0) {
      const matches = suggestions.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(matches);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const router = useRouter()
  const handleHome = () => {
    router.push('/')
  }
  const handleLogout = () => {
    logout();
    localStorage.removeItem('accessToken')
    router.push('/signin');

  };
  return (
    <div className="w-full py-5 px-8 flex justify-between  ">
      <div className="flex items-center gap-4">
        {/* <RiMenu3Fill size={30} color="black" className="flex lg:hidden cursor-pointer"/> */}
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden cursor-pointer p-1 hover:bg-gray-300 rounded-md transition-colors"
        >
          <RiMenu3Fill size={30} color="black" />
        </button>
        <h1 className="text-[24px] text-black font-[500]">Hello 👋🏼,</h1>
      </div>
      <div>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <div className="flex items-center gap-1 border-2 border-[#ED47FF33] rounded-xl px-1 py-1 cursor-pointer hover:border-[#ED47FF] transition-colors">
              <Image
                src="/profile.png"
                width={32}
                height={32}
                alt="Profile"
                className="rounded-xl object-cover"
              />
              <Menu className="w-5 h-5 text-gray-600" />
            </div>
          </DropdownTrigger>
          <DropdownMenu
            className="bg-white p-2 border border-[#ED47FF33] rounded-xl shadow-lg"
            aria-label="Profile Actions"
            variant="flat"
          >
            <DropdownItem
              key="dashboard"
              className="data-[hover=true]:bg-[#ED47FF22] text-black flex items-center gap-2"
              onClick={() => handleHome()}
              startContent={<RiHome4Line size={18} />}
            >
              Home
            </DropdownItem>

            <DropdownItem
              key="logout"
              onClick={() => handleLogout()}
              className="text-red-500 data-[hover=true]:bg-red-50 flex items-center gap-2"
              startContent={<RiLogoutBoxRLine size={18} />}
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
      {/* <div className="flex items-center gap-4">
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <div className="flex items-center gap-1 border-2 border-[#ED47FF33] rounded-xl px-1 py-1 cursor-pointer hover:border-[#ED47FF] transition-colors">
                <Image
                  src="/profile.png"
                  width={32}
                  height={32}
                  alt="Profile"
                  className="rounded-xl object-cover"
                />
                <Menu className="w-5 h-5 text-gray-600" />
              </div>
            </DropdownTrigger>
            <DropdownMenu
              className="bg-white p-2 border border-[#ED47FF33] rounded-xl shadow-lg"
              aria-label="Profile Actions"
              variant="flat"
            >
              <DropdownItem
                key="dashboard"
                className="data-[hover=true]:bg-[#ED47FF22] text-black flex items-center gap-2"
                onClick={() => handleHome()}
                startContent={<RiHome4Line size={18} />}
              >
                Home
              </DropdownItem>

              <DropdownItem
                key="logout"
                onClick={() => handleLogout()}
                className="text-red-500 data-[hover=true]:bg-red-50 flex items-center gap-2"
                startContent={<RiLogoutBoxRLine size={18} />}
              >
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div> */}
    </div>
    // <div className="bg-black w-full">
    //   <div className="flex  justify-between items-center gap-4">

    //     <div className="flex items-center gap-4">
    //       <Dropdown placement="bottom-end">
    //         <DropdownTrigger>
    //           <div className="flex items-center gap-1 border-2 border-[#ED47FF33] rounded-xl px-1 py-1 cursor-pointer hover:border-[#ED47FF] transition-colors">
    //             <Image
    //               src="/profile.png"
    //               width={32}
    //               height={32}
    //               alt="Profile"
    //               className="rounded-xl object-cover"
    //             />
    //             <Menu className="w-5 h-5 text-gray-600" />
    //           </div>
    //         </DropdownTrigger>
    //         <DropdownMenu
    //           className="bg-white p-2 border border-[#ED47FF33] rounded-xl shadow-lg"
    //           aria-label="Profile Actions"
    //           variant="flat"
    //         >
    //           <DropdownItem
    //             key="dashboard"
    //             className="data-[hover=true]:bg-[#ED47FF22] text-black flex items-center gap-2"
    //             onClick={() => handleHome()}
    //             startContent={<RiHome4Line size={18} />}
    //           >
    //             Home
    //           </DropdownItem>

    //           <DropdownItem
    //             key="logout"
    //             onClick={() => handleLogout()}
    //             className="text-red-500 data-[hover=true]:bg-red-50 flex items-center gap-2"
    //             startContent={<RiLogoutBoxRLine size={18} />}
    //           >
    //             Log Out
    //           </DropdownItem>
    //         </DropdownMenu>
    //       </Dropdown>
    //     </div>
    //   </div>
    // </div>
  );
};

export default Adminnavbar

