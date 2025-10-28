'use client';

import { RiDashboardLine, RiLogoutBoxRLine, RiLoginCircleLine, RiUserAddLine } from "react-icons/ri";
import { RxAvatar } from "react-icons/rx";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,

  Input,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
} from "@heroui/react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import useAuthStore from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useGetCreatorList } from "@/app/(main-layout)/queries";
import { useEffect, useState } from "react";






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

export default function Navigation() {
  const [searchValue, setSearchValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);

  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.userType);
  console.log(isAuthenticated, role, "check kr rha authenticated he ya nahi");

  // Ensure we're on the client side before accessing localStorage
  useEffect(() => {
    setIsClient(true);
  }, []);

  const { isPending, error, data } = useGetCreatorList()

  const handleLogout = () => {
    logout();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
    }
    router.push('/signin');
  };
  const handleLogin = () => {
    router.push('/signin');
  };
  const handleDashboard = () => {
    if (role == 'user') {
      router.push('/user-bookings');
    }
    if (role == 'creator') {
      router.push('/bookings-schedule');
    }
    if (role == 'admin') {
      router.push('/admin-dashboard-overview');
    }
  };
  const handleRegister = () => {
    router.push('/signup');
  };
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);

    // Only search on the data coming from the database
    let source = [];
    if (Array.isArray(data?.data) && data.data.length > 0) {
      source = data.data.map((item) => ({
        title: item.name || '',
        description: item.category || '',
        profilePicture: item.profilePicture || '/profile.png',
        ...item
      }));
    }


    if (value.length > 0) {
      const matches = source.filter((item) => {
        // Search by name (case-insensitive)
        const name = (item.name || item.title || '').toLowerCase();
        return name.includes(value.toLowerCase());
      });
      setFilteredSuggestions(matches);
    } else {
      setFilteredSuggestions([]);
    }
  };

  if (!isClient) {
    return (
      <Navbar isBordered className="!bg-white relative h-20 max-w-[1280px] px-[10px] lg:px-[20px] mx-auto">
        <NavbarContent justify="start" className="gap-4">
          <Link href="/">
            <NavbarBrand className="hidden mr-4 sm:flex">
              <Image src="/callifyLogo.png" className="lg:block hidden" width={100} height={100} alt="Logo" />
            </NavbarBrand>
          </Link>
        </NavbarContent>
        <NavbarContent justify="center" className="hidden sm:flex gap-5 text-black">
          <NavbarItem>
            <Link color="foreground" href="/">Home</Link>
          </NavbarItem>
          <NavbarItem>
            <Link color="foreground" href="/explore-creator">Explore Creators</Link>
          </NavbarItem>
          <NavbarItem>
            {isAuthenticated ? (
              <Link color="foreground" href="/contact">Contact Us</Link>
            ) : (
              <Link color="foreground" href="/jointalent">Join as Talent</Link>
            )}
          </NavbarItem>
        </NavbarContent>
        <NavbarContent justify="end" className="gap-4">
          <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
        </NavbarContent>
      </Navbar>
    );
  }

  return (
    <>
      {/* Sidebar for Mobile */}
      <div className={`fixed inset-0 z-50 sm:hidden pointer-events-none ${sidebarOpen ? '' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
          onClick={() => setSidebarOpen(false)}
        />
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} pointer-events-auto`}
        >
          <div className="p-4 flex justify-between items-center border-b">
            <Link href="/">
              <Image src="/callifyLogo.png" width={60} height={60} alt="Logo" />
            </Link>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" color="#000" />
            </button>
          </div>
          <div className="flex flex-col p-4 gap-4 text-black">
            <Link href="/">Home</Link>
            <Link href="/explore-creator">Explore Creators</Link>
            {isAuthenticated ? (
              <Link color="foreground" href="/contact">Contact Us</Link>
            ) : (
              <Link color="foreground" href="/jointalent">Join as Talent</Link>
            )}
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <Navbar isBordered className="bg-white relative h-20 max-w-[1280px] px-[10px] lg:px-[20px] mx-auto">
        <NavbarContent justify="start" className="gap-4">
          <Link href="/">
            <Image src="/callifyLogo.png" className="lg:hidden block" width={80} height={80} alt="Logo" />
          </Link>
          <Link href="/">
            <NavbarBrand className="hidden mr-4 sm:flex">
              <Image src="/callifyLogo.png" className="lg:block hidden" width={115} height={65.43} alt="Logo" />
            </NavbarBrand>
          </Link>
        </NavbarContent>

        {/* Desktop nav links */}
        <NavbarContent justify="center" className="hidden text-black sm:flex gap-5">
          <NavbarItem>
            <Link color="foreground" href="/">Home</Link>
          </NavbarItem>
          <NavbarItem isActive>
            <Link aria-current="page" color="secondary" href="/explore-creator">
              Explore Creators
            </Link>
          </NavbarItem>
          <NavbarItem>
            {isAuthenticated ? (
              <Link color="foreground" href="/contact">Contact Us</Link>
            ) : (
              <Link color="foreground" href="/jointalent">Join as Talent</Link>
            )}
          </NavbarItem>
        </NavbarContent>

        {/* Search + Profile */}
        <NavbarContent as="div" className="items-center gap-4" justify="end">
          {/* Search */}
          <div className="relative border-pink-100">
            <Input
              value={searchValue}
              onChange={handleSearchChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const selected = selectedCreator || filteredSuggestions[0];
                  if (selected) {
                    router.push(`/explore-creator/${selected._id}`);
                  } else {
                    alert("No matching creator found.");
                  }
                }
              }}
              placeholder="Search for Creators....."
              size="sm"
              type="search"
              className="text-black"
              startContent={
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const selected = selectedCreator || filteredSuggestions[0];
                    if (selected) {
                      router.push(`/explore-creator/${selected._id}`);
                      setSearchValue(null);
                    } else {
                      alert("No matching creator found.");
                    }
                  }}
                  className="p-1 text-black"
                >
                  <SearchIcon size={18} />
                </button>
              }
              classNames={{
                base: "w-full lg:w-[387px] h-10",
                mainWrapper: "h-full",
                input: "text-sm pl-2 focus:outline-none focus-visible:outline-none",
                inputWrapper: `
                  h-full font-normal text-default-500 
                  bg-default-400/20 dark:bg-default-500/20 
                  border border-[#ED47FF33] 
                  focus:outline-none focus-visible:outline-none
                  focus-within:outline-none 
                  focus-within:border-pink-100 rounded-[6px]
                  focus-within:ring-2 focus-within:ring-[#ED47FF33]
                  transition-all duration-300 ease-in-out
                `,
              }}
            />

            {filteredSuggestions.length > 0 && (
              <ul className="absolute z-50 mt-1 w-full bg-white border rounded-[10px] shadow-md max-h-[410px] overflow-y-auto">
                {filteredSuggestions.map((item, idx) => (
                  <li
                    key={idx}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    onClick={() => {
                      setSearchValue(item.title);
                      setFilteredSuggestions([]);
                      setSelectedCreator(item);
                      router.push(`/explore-creator/${item._id}`);
                      setSearchValue(null);
                    }}
                  >
                    <Image
                      src={item.profilePicture}
                      width={36}
                      height={36}
                      alt="Avatar"
                      className="rounded-full w-[36px] h-[36px] object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="text-[16px] text-black">{item.title}</span>
                      <span className="text-[12px] text-gray-500">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Profile + Menu Dropdown */}
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <div className="flex items-center gap-1 border-2 border-[#ED47FF33] rounded-[6px] px-1 py-1 cursor-pointer hover:border-[#ED47FF] transition-colors">
                {/* <Image
                  src="/profile.png"
                  width={32}
                  height={32}
                  alt="Profile"
                  className="rounded-xl hidden object-cover"
                /> */}
                <RxAvatar className="w-6 h-6 text-gray-600 lg:block" />
                <Menu className="w-7 h-8 text-gray-600 lg:block hidden" />
              </div>
            </DropdownTrigger>

            <DropdownMenu
              className="bg-white text-black p-2 border border-[#ED47FF33] rounded-xl shadow-lg"
              aria-label="Profile Actions"
              variant="flat"
            >
              {isAuthenticated ? (
                <>
                  <DropdownItem
                    key="dashboard"
                    className="data-[hover=true]:bg-[#ED47FF22] flex items-center gap-2"
                    onClick={handleDashboard}
                    startContent={<RiDashboardLine size={18} />}
                  >
                    Dashboard
                  </DropdownItem>
                  <DropdownItem
                    key="logout"
                    onClick={handleLogout}
                    className="text-red-500 data-[hover=true]:bg-red-50 flex items-center gap-2"
                    startContent={<RiLogoutBoxRLine size={18} />}
                  >
                    Log Out
                  </DropdownItem>
                </>
              ) : (
                <>
                  <DropdownItem
                    key="login"
                    className="data-[hover=true]:bg-[#ED47FF22] flex items-center gap-2"
                    onClick={handleLogin}
                    startContent={<RiLoginCircleLine size={18} />}
                  >
                    Login
                  </DropdownItem>
                  <DropdownItem
                    key="register"
                    className="data-[hover=true]:bg-[#ED47FF22] flex items-center gap-2"
                    onClick={handleRegister}
                    startContent={<RiUserAddLine size={18} />}
                  >
                    Register
                  </DropdownItem>
                </>
              )}
            </DropdownMenu>
          </Dropdown>

          <button
            className="sm:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" color="#000" />
          </button>
        </NavbarContent>
      </Navbar>
    </>
  );
}