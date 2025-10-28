'use client'

import { ButtonLoader } from "@/app/(components)/Loader";
import { useUpdateProfile } from "../queries";
import { useGetMyDetails } from "@/app/queries";
import React, { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form";
import { BsArrowRightCircleFill } from "react-icons/bs";

const countries = [
  { code: "+1", flag: "https://flagcdn.com/w20/us.png", name: "United States", emoji: "🇺🇸" },
  { code: "+1", flag: "https://flagcdn.com/w20/ca.png", name: "Canada", emoji: "🇨🇦" },
  { code: "+44", flag: "https://flagcdn.com/w20/gb.png", name: "United Kingdom", emoji: "🇬🇧" },
  { code: "+33", flag: "https://flagcdn.com/w20/fr.png", name: "France", emoji: "🇫�" },
  { code: "+49", flag: "https://flagcdn.com/w20/de.png", name: "Germany", emoji: "🇩🇪" },
  { code: "+39", flag: "https://flagcdn.com/w20/it.png", name: "Italy", emoji: "🇮🇹" },
  { code: "+34", flag: "https://flagcdn.com/w20/es.png", name: "Spain", emoji: "🇪🇸" },
  { code: "+31", flag: "https://flagcdn.com/w20/nl.png", name: "Netherlands", emoji: "🇳🇱" },
  { code: "+46", flag: "https://flagcdn.com/w20/se.png", name: "Sweden", emoji: "🇸🇪" },
  { code: "+47", flag: "https://flagcdn.com/w20/no.png", name: "Norway", emoji: "🇳🇴" },
  { code: "+45", flag: "https://flagcdn.com/w20/dk.png", name: "Denmark", emoji: "🇩🇰" },
  { code: "+358", flag: "https://flagcdn.com/w20/fi.png", name: "Finland", emoji: "🇫🇮" },
  { code: "+41", flag: "https://flagcdn.com/w20/ch.png", name: "Switzerland", emoji: "🇨🇭" },
  { code: "+43", flag: "https://flagcdn.com/w20/at.png", name: "Austria", emoji: "🇦🇹" },
  { code: "+32", flag: "https://flagcdn.com/w20/be.png", name: "Belgium", emoji: "�🇪" },
  { code: "+351", flag: "https://flagcdn.com/w20/pt.png", name: "Portugal", emoji: "🇵🇹" },
  { code: "+353", flag: "https://flagcdn.com/w20/ie.png", name: "Ireland", emoji: "�🇮�" },
  { code: "+48", flag: "https://flagcdn.com/w20/pl.png", name: "Poland", emoji: "🇵🇱" },
  { code: "+420", flag: "https://flagcdn.com/w20/cz.png", name: "Czech Republic", emoji: "🇨🇿" },
  { code: "+36", flag: "https://flagcdn.com/w20/hu.png", name: "Hungary", emoji: "🇭🇺" },
  { code: "+30", flag: "https://flagcdn.com/w20/gr.png", name: "Greece", emoji: "🇬🇷" },
  { code: "+90", flag: "https://flagcdn.com/w20/tr.png", name: "Turkey", emoji: "🇹🇷" },
  { code: "+7", flag: "https://flagcdn.com/w20/ru.png", name: "Russia", emoji: "🇷🇺" },
  { code: "+91", flag: "https://flagcdn.com/w20/in.png", name: "India", emoji: "🇮🇳" },
  { code: "+86", flag: "https://flagcdn.com/w20/cn.png", name: "China", emoji: "🇨🇳" },
  { code: "+81", flag: "https://flagcdn.com/w20/jp.png", name: "Japan", emoji: "🇯🇵" },
  { code: "+82", flag: "https://flagcdn.com/w20/kr.png", name: "South Korea", emoji: "🇰🇷" },
  { code: "+61", flag: "https://flagcdn.com/w20/au.png", name: "Australia", emoji: "🇦🇺" },
  { code: "+64", flag: "https://flagcdn.com/w20/nz.png", name: "New Zealand", emoji: "🇳🇿" },
  { code: "+55", flag: "https://flagcdn.com/w20/br.png", name: "Brazil", emoji: "🇧🇷" },
  { code: "+52", flag: "https://flagcdn.com/w20/mx.png", name: "Mexico", emoji: "🇲🇽" },
  { code: "+54", flag: "https://flagcdn.com/w20/ar.png", name: "Argentina", emoji: "🇦🇷" },
  { code: "+56", flag: "https://flagcdn.com/w20/cl.png", name: "Chile", emoji: "🇨🇱" },
  { code: "+57", flag: "https://flagcdn.com/w20/co.png", name: "Colombia", emoji: "��" },
  { code: "+51", flag: "https://flagcdn.com/w20/pe.png", name: "Peru", emoji: "🇵🇪" },
  { code: "+27", flag: "https://flagcdn.com/w20/za.png", name: "South Africa", emoji: "🇿🇦" },
  { code: "+20", flag: "https://flagcdn.com/w20/eg.png", name: "Egypt", emoji: "🇪🇬" },
  { code: "+234", flag: "https://flagcdn.com/w20/ng.png", name: "Nigeria", emoji: "🇳🇬" },
  { code: "+254", flag: "https://flagcdn.com/w20/ke.png", name: "Kenya", emoji: "🇰🇪" },
  { code: "+971", flag: "https://flagcdn.com/w20/ae.png", name: "UAE", emoji: "��" },
  { code: "+966", flag: "https://flagcdn.com/w20/sa.png", name: "Saudi Arabia", emoji: "🇸🇦" },
  { code: "+65", flag: "https://flagcdn.com/w20/sg.png", name: "Singapore", emoji: "🇸🇬" },
  { code: "+60", flag: "https://flagcdn.com/w20/my.png", name: "Malaysia", emoji: "🇲🇾" },
  { code: "+66", flag: "https://flagcdn.com/w20/th.png", name: "Thailand", emoji: "🇹🇭" },
  { code: "+84", flag: "https://flagcdn.com/w20/vn.png", name: "Vietnam", emoji: "🇻🇳" },
  { code: "+63", flag: "https://flagcdn.com/w20/ph.png", name: "Philippines", emoji: "🇵🇭" },
  { code: "+62", flag: "https://flagcdn.com/w20/id.png", name: "Indonesia", emoji: "🇮🇩" },
];


export default function CreatorProfileForm() {
  const [profileImage, setProfileImage] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [selectedFile, setSelectedFile] = useState({})
  const [showDropdown, setShowDropdown] = useState(false)
  const fileInputRef = useRef(null)
  const { mutate: updatedProfile, isPending: updateProfilePending } = useUpdateProfile()
  const { isPending, data: profileData, isError } = useGetMyDetails()


  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setProfileImage(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullname: '',
      name: '',
      phone: '',
      email: '',
      bio: '',
      creatorRates: [
        { minDuration: null, price: null },
        { minDuration: null, price: null },
        { minDuration: null, price: null }
      ]
    }
  });

  const onSubmit = (data) => {
    
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('phone', data.phone)
    // formData.append('email', data.email)
    formData.append('bio', data.bio)
    formData.append('creatorRates', JSON.stringify(data.creatorRates))
    formData.append('image', selectedFile)
    updatedProfile(formData)
  };

  useEffect(() => {
    if (profileData && !isPending) {
      const formattedRates = profileData?.data?.creatorRates?.map((rate) => {
        return {
          minDuration: rate.minDuration,
          price: rate.price
        };
      });
      

      reset({
        name: profileData?.data?.name,
        email: profileData?.data?.email,
        bio: profileData?.data?.bio,
        fullname: profileData?.data?.name,
        creatorRates: formattedRates
      })
      setProfileImage(profileData?.data?.profilePicture)
    }

  }, [profileData, reset])


  return (
    <div className=" w-full flex justify-center ">
      <div className="w-full mx-10 bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
            <img
              src={profileImage}
              alt="Profile"
              className="w-[90px] h-[90px] rounded-full border-2 border-gray-300 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-full flex items-center justify-center transition">
              <svg className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M15 10l4.553-4.553a1 1 0 00-1.414-1.414L13.586 8.586 15 10zM13.586 8.586L5 17.172V19h1.828l8.586-8.586-1.828-1.828z"></path>
              </svg>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white border border-gray-300 w-6 h-6 rounded-full flex items-center justify-center shadow">
              <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 113 3L7 19.5H4v-3L16.5 3.5z"></path>
              </svg>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
          <h2 className="text-[20px] font-semibold text-gray-800">{profileData?.data?.name}</h2>
        </div>

        {/* Flexbox two-column form layout */}
        <form onSubmit={handleSubmit(onSubmit)} className="join-from">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" placeholder="Please enter your full name" {...register('fullname')} className="border border-gray-300 rounded-[8px] px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-100 lg:w-[400px] w-full" style={{ height: '52px' }} />
              </div> */}
              <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input type="text" placeholder="Please enter your username" className="border border-gray-300 rounded-[8px] px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-100 lg:w-[400px] w-full" style={{ height: '52px' }} {...register('name', { required: "name is required" })} />
                {errors.name && <p className="!text-red-500 text-sm ">{errors.name.message}</p>}
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" readOnly placeholder="Please enter your email" className="border border-gray-300 rounded-[8px] px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-100 lg:w-[400px] w-full" style={{ height: '52px' }} {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email address"
                  }
                })} />
                {errors.email && <p className="!text-red-500 text-sm ">{errors.email.message}</p>}
              </div>
              
            </div>
            <div className="">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Service Rates
              </label>
              <div className="space-y-4">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="flex flex-col md:flex-row gap-4 p-4 border border-gray-200 rounded-[12px]">
                    <div className="flex flex-col gap-2 flex-1">
                      <label className="text-xs font-medium text-gray-600">
                        Duration (minutes)
                      </label>
                      <input
                      disabled
                        type="text"
                        // placeholder="15"
                        {...register(`creatorRates.${index}.minDuration`, {
                          required: "Duration is required",
                          min: { value: 1, message: "Duration must be at least 1 minute" }
                        })}
                        className="border border-gray-300 rounded-[8px] px-3 py-2 focus:outline-none focus:ring focus:ring-[#ED47FF] focus:ring-opacity-20 focus:border-[#ED47FF] transition-all"
                        style={{ height: '44px' }}
                      />
                      {errors.creatorRates?.[index]?.minDuration && (
                        <p className="text-red-500 text-xs">
                          {errors.creatorRates[index].minDuration.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 flex-1">
                      <label className="text-xs font-medium text-gray-600">
                        Price ($)
                      </label>
                      <input
                        type="number"
                        placeholder="50"
                        {...register(`creatorRates.${index}.price`, {
                          required: "Price is required",
                          min: { value: 1, message: "Price must be at least $1" }
                        })}
                        className="border border-gray-300 rounded-[8px] px-3 py-2 focus:outline-none focus:ring focus:ring-[#ED47FF] focus:ring-opacity-20 focus:border-[#ED47FF] transition-all"
                        style={{ height: '44px' }}
                      />
                      {errors.creatorRates?.[index]?.price && (
                        <p className="text-red-500 text-xs">
                          {errors.creatorRates[index].price.message}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <textarea
                placeholder="Write your Bio here e.g your hobbies, interests ETC"
                {...register('bio', { required: "bio is required" })}
                className="border rounded-[8px] border-gray-300  px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-100 resize-none lg:w-[850px] w-full" style={{ height: '152px' }}
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="submit"
              className="bg-[#ED47FF] hover:bg-[#d63df0] flex justify-center items-center gap-2 text-white h-[52px] rounded-[10px] px-6 transition-all duration-200 ease-in-out hover:shadow-md active:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ED47FF] focus:ring-opacity-30"
            >

              {updateProfilePending ? <>
                <ButtonLoader size="small" />
                <div>
                  Updating...
                </div>
              </> : <>
                Update profile
                <BsArrowRightCircleFill
                  size={24}
                  color={"white"}
                />
              </>
              }
            </button>
          </div>
          {/*  */}
        </form>

      </div>
    </div>
  )
}