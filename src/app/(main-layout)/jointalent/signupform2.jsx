"use client"
import { useForm } from "react-hook-form"
import backIcons from '../../../../public/backIcons.svg';
import { useEffect, useRef, useState } from "react"
import { ChevronDown, Plus, X } from "lucide-react"
import Image from "next/image"
import { CTABtn } from "@/components"
import countries from "@/data/country"
import FormError from "@/components/FormError"
import { useCreatorSignUp } from "./queries"
import { API_URL } from "@/lib/config"
import { ButtonLoader } from "@/app/(components)/Loader"
import Link from "next/link"
import { useSendOtp, useVerifyOtp } from "../signup/queries"

export default function MultiStepForm() {
  const { mutate: creatorSignUp, isPending: signingUp } = useCreatorSignUp();
  const { mutate: sendOtpfunc, isPending: sendingOtp } = useSendOtp();
  const { mutate: verifyMutate, isPending: veifyingOtp } = useVerifyOtp();

  // OTP modal state
  const [otpOpen, setOtpOpen] = useState(false);
  const [savedForm, setSavedForm] = useState(null);
  const [emailForOtp, setEmailForOtp] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const otpInputsRef = useRef([]);


  const [step, setStep] = useState(1)
  const [agreed, setAgreed] = useState(false)

  const prevStep = () => {
    console.log(step, "the only steo");

    if (step > 1) setStep((prevStep) => prevStep - 1)
  }

  const [characterCount, setCharacterCount] = useState(0)
  const [socialLinks, setSocialLinks] = useState([{ id: 1, platform: "instagram", url: "" }])
  const [selectedCountry, setSelectedCountry] = useState({
    code: "+1",
    flag: "https://flagcdn.com/w20/us.png",
    name: "United States",
    emoji: "🇺🇸",
  })
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const socialPlatforms = ["Instagram", "Facebook", "Tiktok", "Youtube", "X"]
  const categoryList = ["Model", "Internet Personality", "Content Creator", "Travel", "Education & Advice"]



  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleUploadImage(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfileImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadImage = async (file) => {
    setProfileLoading(true)
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch(`${API_URL}/v1/users/upload-image`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Image upload failed');
      }

      const data = await response.json();
      // setValue('profilePicture', `${data.url}`)
      setValue('profilePicture', `${data.url}`, { shouldValidate: true }); // ✅ validates immediately
      await trigger('profilePicture');
      setProfileLoading(false)


      return data.url;
    } catch (error) {
      console.error('Image upload error:', error);
      throw error;
    }
  }

  const addSocialLink = () => {
    const newId = Math.max(...socialLinks.map((link) => link.id)) + 1
    setSocialLinks([...socialLinks, { id: newId, platform: "instagram", url: "" }])
  }

  const removeSocialLink = (id) => {
    if (socialLinks.length > 1) {
      setSocialLinks(socialLinks.filter((link) => link.id !== id))
    }
  }

  const updateSocialLink = (id, field, value) => {
    setSocialLinks(socialLinks.map((link) => (link.id === id ? { ...link, [field]: value } : link)))
  }

  const selectCountry = (country) => {
    setSelectedCountry(country)
    setShowCountryDropdown(false)
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    watch,
    setValue,
    // getValues
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      gender: "",
      category: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      country: "",
      bio: "",
      role: "creator",
      profilePicture: "",
      socialLinks: {
        instagram: '',
        facebook: '',
        tiktok: '',
        youtube: '',
        twitter: '',
      },
      largestFollowing: {
        platform: "",
        count: 0
      },
      creatorRates: [
        {
          minDuration: 1,
          price: null
        }, {
          minDuration: 5,
          price: null
        }, {
          minDuration: 10,
          price: null
        }
      ],
    }
  })

  const nextStep = async () => {
    let fieldsToValidate = [];

    if (step === 1) {
      fieldsToValidate = ['name', 'pronoun', 'category', 'email', 'password', 'confirmPassword']

    }
    else if (step === 2) {
      fieldsToValidate = ["phone", "country", "largestFollowing.platform", "profilePicture", "bio"]
    }
    else if (step === 3) {
      fieldsToValidate = ["creatorRates.0.price", "creatorRates.1.price", "creatorRates.2.price"]
    }

    const isValidate = await trigger(fieldsToValidate)

    if (isValidate) {
      setStep((prev) => prev + 1)
    }
    else {
      console.log('fill the form correctly')
    }
  }

  const handleGender = (gender) => {
    setValue("gender", gender)
  }

  // const onSubmit = (data) => {
  //   if (!agreed) {
  //     alert("Please agree to the Creator Policy and Terms & Conditions");
  //     return
  //   }

  //   // Filter out empty social links
  // const filteredSocialLinks = Object.entries(data.socialLinks)
  //   .filter(([platform, url]) => url && url.trim() !== '')
  //   .reduce((acc, [platform, url]) => {
  //     acc[platform] = url;
  //     return acc;
  //   }, {});


  //   const payload = {
  //     name: data.name,
  //     gender: data.gender,
  //     category: data.category,
  //     email: data.email,
  //     password: data.password,
  //     phone: `${selectedCountry.code}${data.phone}`,
  //     country: data.country,
  //     role: "creator",
  //     // Only include socialLinks if there are any
  //     socialLinks: filteredSocialLinks,
  // largestFollowerCount: {
  //   platform: data.largestFollowing.platform,
  //   count: data.largestFollowing.count || 0
  // },
  //     bio: data.bio,
  //     profilePicture: data.profilePicture || '',
  //     creatorRates: data.creatorRates
  //   }

  //   console.log("Submitting payload:", payload);


  //   creatorSignUp(payload);
  // }

  // OTP functions start here
  const handleSendOtp = (data) => {
    setOtpError("");
    sendOtpfunc({ email: data.email }, {
      onSuccess: () => {
        setSavedForm(data);
        setEmailForOtp(data.email);
        setOtpOpen(true);
        setTimeout(() => otpInputsRef.current[0]?.focus(), 50);
      },
      onError: (err) => {
        console.error("send-otp error", err);
        setOtpError("Unable to send OTP. Try again.");
      },
    });
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const val = value.slice(-1);
    const next = [...otpValues];
    next[index] = val;
    setOtpValues(next);
    if (val && index < 3) otpInputsRef.current[index + 1]?.focus();
    if (!val && index > 0) otpInputsRef.current[index - 1]?.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    setOtpError("");
    const otp = otpValues.join("");
    if (otp.length !== 4) {
      setOtpError("Please enter 4 digit code");
      return;
    }
    verifyMutate({
      email: savedForm.email,
      otp: otp
    },
      {
        onSuccess: async (data) => {
          setOtpOpen(false)
          const { token } = await data
          const filteredSocialLinks = Object.entries(savedForm?.socialLinks)
            .filter(([platform, url]) => url && url.trim() !== '')
            .reduce((acc, [platform, url]) => {
              acc[platform] = url;
              return acc;
            }, {});

          const payload = {
            name: savedForm.name,
            gender: savedForm.gender,
            category: savedForm.category,
            email: savedForm.email,
            password: savedForm.password,
            country: savedForm.country,
            role: "creator",
            socialLinks: filteredSocialLinks,
            largestFollowerCount: {
              platform: savedForm.largestFollowing.platform,
              count: savedForm.largestFollowing.count || 0
            },
            bio: savedForm.bio,
            profilePicture: savedForm.profilePicture || '',
            creatorRates: savedForm.creatorRates
          }
          console.log(payload);
          
          creatorSignUp({ payload, token })
          setOtpValues(["", "", "", ""]);
        },
        onError: (error) => {
          setOtpOpen(false)
          setOtpValues(["", "", "", ""]);
        },

      }
    )
  };


  // OTP WORK end here

  useEffect(() => {
    const socialLinkObject = {
      instagram: "",
      facebook: "",
      tiktok: "",
      youtube: "",
      twitter: ""
    }
    socialLinks.forEach((social) => {
      socialLinkObject[social.platform.toLowerCase()] = social.url
    })
    setValue('socialLinks', socialLinkObject)
  }, [socialLinks, setValue])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-2 mx-auto max-w-[1440px]">
      {/* Progress Tracker - Exact match to image */}
      <div className="w-full max-w-[1100px] mx-auto mt-4 mb-10">
        <div className="relative flex items-center justify-around">
          {/* Full background line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-[#444444] transform -translate-y-1/2"></div>

          {/* Progress line */}
          <div
            className="absolute top-4 left-0 h-0.5 bg-[#ED47FF] transform -translate-y-1/2 transition-all duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>

          {/* Step 1 */}
          <div className="relative flex flex-col items-center">
            <div
              className={`w-[32px] h-[32px] rounded-full border-2 flex items-center justify-center z-10 bg-[#ED47FF] transition-all duration-300 ${step >= 1 ? "bg-[#ED47FF]" : "border-[#444444]"
                }`}
            >
              {step >= 1 && <div className="w-[10px] h-[10px] bg-white rounded-full"></div>}
            </div>
            <span className="text-[18px] font-[500] font-poppins text-[#444444] mt-3">Step 1</span>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center">
            <div
              className={`w-[32px] h-[32px] rounded-full border-2 flex items-center justify-center z-10 bg-[#ED47FF] transition-all duration-300 ${step >= 2 ? "bg-[#ED47FF]" : "bg-white border-[#444444]"
                }`}
            >
              <div className={`w-[10px] h-[10px] ${step >= 2 ? "bg-white" : "bg-black"} rounded-full`}></div>
            </div>
            <span className="text-[18px] font-[500] font-poppins text-[#444444] mt-3">Step 2</span>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center">
            <div
              className={`w-[32px] h-[32px] rounded-full border-2 flex items-center justify-center z-10 bg-[#ED47FF] transition-all duration-300 ${step >= 3 ? "bg-[#ED47FF]" : "bg-white border-[#444444]"
                }`}
            >
              <div className={`w-[10px] h-[10px] ${step >= 3 ? "bg-white" : "bg-black"} rounded-full`}></div>

            </div>
            <span className="text-[18px] font-[500] font-poppins text-[#444444] mt-3">Step 3</span>
          </div>
        </div>
      </div>

      {/* Form Box */}
      <div className="bg-white rounded-[20px] border border-gray-200 md:px-9 px-4 py-6 w-full max-w-[1100px]" style={{ boxShadow: "rgba(16, 24, 40, 0.03)" }}>
        <form onSubmit={handleSubmit(handleSendOtp)} className="join-from">
          {step === 1 && (
            <div className="space-y-6">
              <div className="pb-3">
                <label className="join-talent-lable">Name</label>
                <input
                  type="text"
                  {...register("name", {
                    required: "Name is required"
                  })}
                  placeholder="name"
                  className="join-talent-input "
                />
                <FormError error={errors.name} />
              </div>

              <div className="flex gap-3 pb-3">
                <button
                  type="button"
                  onClick={() => handleGender("male")}
                  className={`!h-[56px] !w-[70px] md:!w-[100px] he-she ${watch("gender") === "male" ? "border-none bg-[#ED47FF] text-white" : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  He
                </button>
                <button
                  type="button"
                  onClick={() => handleGender("female")}
                  className={`!h-[56px] !w-[70px] md:!w-[100px] he-she ${watch("gender") === "female" ? "border-none bg-[#ED47FF] text-white" : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  She
                </button>
              </div>
              {/* <div className="flex gap-3 pb-3">
                <button
                  type="button"
                  onClick={() => handleGender("male")}
                  className={`he-she ${watch("gender") === "male" ? "border-none bg-[#ED47FF] text-white" : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  He
                </button>
                <button
                  type="button"
                  onClick={() => handleGender("female")}
                  className={`he-she ${watch("gender") === "female" ? "border-none bg-[#ED47FF] text-white" : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  She
                </button>
              </div> */}

              <div className="pb-3">
                <label className="join-talent-lable">Category</label>
                <div className="relative">
                  <select
                    {...register('category', { required: 'category is required' })}
                    className="appearance-none join-talent-input bg-transparent text-black"
                  >
                    <option value=""></option>
                    {categoryList.map((category, index) => (
                      <option key={index} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <Image src={"/CountrySelectArrow.png"} alt="downicon" className="absolute right-5 top-8 transform text-gray-500 pointer-events-none" height={15} width={15} />
                </div>
                <FormError error={errors.category} />
              </div>

              <div className="pb-3">
                <label className="join-talent-lable">Email</label>
                <input
                  type="text"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: "Invalid email address"
                    }
                  })}
                  className="join-talent-input"
                />
                <FormError error={errors.email} />
              </div>

              <div className="pb-3">
                <label className="join-talent-lable">Add New Password</label>
                <input
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 8, message: "Password must be at least 8 characters long" },
                  })}
                  className="join-talent-input"
                />
                <FormError error={errors.password} />
              </div>

              <div className="pb-3">
                <label className="join-talent-lable">Confirm New Password</label>
                <input
                  type="password" // Changed from type="text"
                  {...register("confirmPassword", {
                    required: "Confirmation is required",
                    validate: (value) => {
                      const password = watch('password');
                      return password === value || "Passwords don't match";
                    }
                  })}
                  className="join-talent-input"
                />
                <FormError error={errors.confirmPassword} />
              </div>

            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="">
                {/* Phone Number */}
                {/* <div className="mb-7">
                  <label htmlFor="phone" className="join-talent-lable">
                    Phone Number
                  </label>
                  <div className="flex">
                    <div className="relative">
                      <button
                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                        className="flex items-center justify-center min-w-[60px] mt-3 w-full border border-[#000000] rounded-l-[12px] px-3 py-5 outline-none text-[16px] font-poppins"
                      >
                        <img
                          src={selectedCountry.flag || "/placeholder.svg"}
                          alt={selectedCountry.name}
                          className="w-5 h-4 mr-1 object-cover"
                          onError={(e) => {
                            // Fallback to emoji if image fails to load
                            e.target.style.display = "none"
                            e.target.nextSibling.style.display = "inline"
                          }}
                        />
                        <span className="text-lg hidden">{selectedCountry.emoji}</span>
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                      </button>

                      {showCountryDropdown && (
                        <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-md shadow-lg z-20 max-h-60 overflow-y-auto">
                          {countries.map((country, index) => (
                            <div
                              key={index}
                              className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              onClick={() => selectCountry(country)}
                            >
                              <img
                                src={country.flag || "/placeholder.svg"}
                                alt={country.name}
                                className="w-5 h-4 mr-2 object-cover"
                                onError={(e) => {
                                  e.target.style.display = "none"
                                  e.target.nextSibling.style.display = "inline"
                                }}
                              />
                              <span className="text-lg mr-2 hidden">{country.emoji}</span>
                              <span className="text-sm mr-2 font-mono">{country.code}</span>
                              <span className="text-sm">{country.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      {...register('phone', { required: 'phone number is required' })}
                      className="flex-1 border-l-0 mt-3 w-full border border-[#000000] rounded-r-[12px] px-3 py-4 outline-none text-[16px] font-poppins"
                    />
                  </div>
                  <FormError error={errors.phone} />
                </div> */}

                {/* Country */}
                <div className="mb-7">
                  <label htmlFor="country" className="join-talent-lable">
                    Country
                  </label>
                  <div className="relative">
                    <select
                      // id="country"
                      {...register('country', { required: 'country is required' })}
                      className="appearance-none join-talent-input"
                    >
                      <option value=""></option>
                      {countries.map((country, index) => (
                        <option key={index} value={country.name.toLowerCase().replace(/\s+/g, "-")}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                    <Image src={"/CountrySelectArrow.png"} alt="downicon" className="absolute right-5 top-8 transform text-gray-500 pointer-events-none" height={15} width={15} />
                  </div>
                  <FormError error={errors.country} />
                </div>

                {/* Social Links */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <label className="join-talent-lable">Add Your Social Links</label>
                    <button
                    type="button"
                      onClick={addSocialLink}
                      className="flex items-center text-xs bg-[#333333] leading-[80%] font-poppins text-[16px] font-[400] text-[#ffffff] p-[18px] rounded-[10px] cursor-pointer mb-1"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add a Social Link
                    </button>
                  </div>

                  {socialLinks?.map((link, index) => (
                    <div key={link.id} className="flex mb-3 last:mb-0">
                      <input
                        type="text"
                        placeholder="Type or Paste Links here"
                        value={link.url}
                        onChange={(e) => updateSocialLink(link.id, "url", e.target.value)}
                        className=" flex-1 w-full border border-[#000000] rounded-l-[12px] px-3 py-4 outline-none text-[16px] font-poppins"
                      />
                      <div className="relative">
                        <select
                          value={link.platform}
                          onChange={(e) => updateSocialLink(link.id, "platform", e.target.value)}
                          className="border border-[#000000] border-l-0 min-w-[120px] appearance-none flex items-center justify-center w-full rounded-r-[12px] px-3 py-5 outline-none"
                        >
                          {socialPlatforms.map((platform) => (
                            <option key={platform} value={platform}>
                              {platform}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                      </div>
                      {socialLinks.length > 1 && (
                        <button
                          onClick={() => removeSocialLink(link.id)}
                          className="h-12 px-3 border border-gray-300 border-l-0 rounded-r-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      {socialLinks.length === 1 && <div className="h-12 border-l-0 rounded-r-md"></div>}
                    </div>
                  ))}
                </div>

                {/* Largest Following */}
                <div className="mb-7">
                  <label htmlFor="following" className="join-talent-lable">
                    Where is your largest following?
                  </label>
                  <div className="relative">
                    <select
                      id="following"
                      className="appearance-none join-talent-input"
                      {...register('largestFollowing.platform', { required: 'Please select your largest following platform' })}
                    >
                      <option value=""></option>
                      {socialPlatforms.map((platform) => (
                        <option key={platform} value={platform.toLowerCase()}>
                          {platform}
                        </option>
                      ))}
                    </select>
                    <Image src={"/CountrySelectArrow.png"} alt="downicon" className="absolute right-5 top-8 transform text-gray-500 pointer-events-none" height={15} width={15} />
                  </div>
                  <FormError error={errors.largestFollowing?.platform} />
                </div>

                {/* Additional Info */}
                <div className="mb-7">
                  <label htmlFor="additional-info" className="join-talent-lable">
                    Anything else we should know about you?
                  </label>
                  <div className="relative">
                    <textarea
                      id="additional-info"
                      rows="5"
                      className="join-talent-input"
                      maxLength="250"
                      {...register('bio', { required: 'Bio should not be empty' })}
                    ></textarea>
                    <span className="absolute bottom-2 right-3 text-sm text-gray-500">{characterCount}/250</span>
                  </div>
                  <FormError error={errors.bio} />
                </div>

                {/* Profile Picture */}
                <div className="mb-8">
                  <label className="join-talent-lable">Upload Profile Picture</label>
                  <div className="flex items-start space-x-4 ">
                    <div className={`mt-3 border ${errors.profilePicture ? 'border-red-500' : 'border-[#000000]'}  rounded-[12px] p-3`}>
                      <div className="rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                        {profileLoading ? (
                          <div className="w-[120px] h-[120px] flex items-center justify-center">
                            {/* <ButtonLoader /> */}
                            <div className="w-8 h-8 border-4 border-gray-300 border-t-[#ED47FF] rounded-full animate-spin"></div>
                          </div>
                        ) : profileImage ? (
                          <img
                            src={profileImage}
                            alt="Profile"
                            className="w-[120px] h-[120px] object-cover rounded-full"
                          />
                        ) : (
                          <Image
                            src="/Avatar.png"
                            alt="Default Avatar"
                            width={120}
                            height={120}
                            className="rounded-full"
                          />
                        )}

                      </div>
                    </div>
                    <div className="my-auto ps-3">
                      <label className="inline-block bg-[#333333] leading-[80%] font-poppins text-[16px] font-[400] text-[#ffffff] p-[18px] rounded-[10px] cursor-pointer mb-1">
                        Choose a photo
                        <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                      </label>
                      <div className="leading-[80%] ms-1 font-poppins text-[12px] font-[400] text-[#444444] mt-3">
                        <p className="mb-2">File size: Maximum 2 MB</p>
                        <p className="mb-2">Min Resolution: 400x400 pixels</p>
                        <p>Accepted formats: JPG, PNG</p>
                      </div>
                    </div>
                  </div>
                </div>
                <input
                  type="hidden"
                  {...register('profilePicture', {
                    required: 'Profile picture is required'
                  })}
                />
              </div>

              <FormError error={errors.profilePicture} />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="">
                <div className="">
                  <h2 className="leading-[80%] font-poppins text-[22px] font-[500] text-[#040404] mb-7">Set your base prices</h2>
                  <div className="space-y-4 mb-12">
                    {watch('creatorRates').map((rate, index) => (
                      <div key={index} className="grid grid-cols-2 gap-4">
                        <div className="w-full border border-[#000000] rounded-[12px] px-3 py-4 outline-none font-poppins flex items-center">
                          <span className="pl-2 leading-[80%] font-poppins text-[18px] font-[500] text-[#444444]">
                            {rate.minDuration} - minute video
                          </span>
                        </div>
                        <div className="relative">
                          <span className="absolute left-4 top-[28px] transform -translate-y-1/2 text-[#444444] text-[18px] font-[500]">$</span>
                          <input
                            type="text"
                            placeholder="_ _ _"
                            {...register(`creatorRates.${index}.price`, {
                              required: 'Pricing is required',
                              pattern: {
                                value: /^[0-9]+$/,
                                message: "Only numbers are allowed"
                              }
                            })}
                            className="w-full border border-[#000000] rounded-[12px] px-3 py-4 outline-none font-poppins pl-10 text-[#444444] placeholder-gray-400 text-[18px]"
                          />
                          {/* {errors.creatorRates?.[index]?.price && (
                            <p className="text-red-500 mt-1 text-sm">{errors.creatorRates[index].price.message}</p>
                          )} */}
                          <FormError error={errors.creatorRates?.[index]?.price} />
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="agree"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 accent-[#ED47FF]"
                        required
                      />
                      <label htmlFor="agree" className="text-sm text-black">
                        I agree to the{" "}
                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ED47FF] underline"
                        >
                          Creator Policy
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/terms-condition"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ED47FF] underline"
                        >
                          Terms & Conditions
                        </Link>
                      </label>
                    </div>
                  </div>
                  <button className="w-full bg-[#ED47FF] px-[22px] py-[20px] rounded-[10px] text-[18px] font-poppins leading-[120%] font-[500] text-[#040404] flex gap-2 justify-center items-center" type="submit">
                    {(signingUp || sendingOtp) ? (
                      <>
                        <ButtonLoader size="small" />
                        <div>
                          Joining...
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          Join as talent
                        </div>
                        <div className="mt-[-1px]">
                          <Image
                            src={"/arrowbtn.svg"}
                            alt="img"
                            width={25}
                            height={25}
                          />
                        </div>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>

        {/* Navigation Buttons */}
        <div className="flex justify-center mt-8 gap-4">
          {/* Back Button: Hidden on step 1 */}
          {step > 1 && (
            <button
              onClick={prevStep}
              className="w-full sm:w-[181px]  flex justify-center items-center gap-2 rounded-[10px] border border-[#040404] font-[500] text-black h-[52px] sm:h-[56px] hover:bg-gray-100 transition-all duration-200 text-[16px] sm:text-[18px]"
            >
              <Image src={backIcons} alt="Back" className="w-4 h-4 sm:w-7 sm:h-7" />
              Back
            </button>
          )}

          {/* Continue Button: Hidden on step 3 */}
          {step < 3 && (
            <CTABtn
              text="Continue"
              padY={20}
              disabled={profileLoading == true}
              onClickFunc={nextStep}
              mxauto="" // Removed mx-auto to avoid centering within flex
              bgColor="#ED47FF"
              border="border-none"
              textcolor="primary1"
              btnimage="/arrowbtn.svg" />

          )}
        </div>

      </div>
      {otpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOtpOpen(false)} />
          <div className="relative bg-white rounded-2xl w-full max-w-md p-6 shadow-xl border-2 border-[#ED47FF]">
            <h3 className="text-lg font-semibold mb-3 text-[#040404]">Enter Verification Code</h3>
            <p className="text-sm text-gray-600 mb-4">We sent a 4-digit code to <span className="font-medium">{emailForOtp}</span></p>

            <div className="flex justify-center gap-3 mb-3">
              {otpValues.map((v, i) => (
                <input
                  key={i}
                  ref={(el) => (otpInputsRef.current[i] = el)}
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={1}
                  value={v}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(e, i)}
                  className="w-12 h-12 text-black bg-white text-center text-xl border-[#ED47FF] border rounded-lg focus:border-[#ED47FF] focus:ring-0"
                />
              ))}
            </div>

            {otpError && <div className="text-red-500 text-sm mb-2">{otpError}</div>}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={veifyingOtp || signingUp}
                className="flex-1 items-center rounded-lg py-2 bg-[#ED47FF] text-[#040404] font-semibold hover:bg-[#d63df0] transition-colors disabled:opacity-50"
              >
                {veifyingOtp ? <><ButtonLoader size="small" /> Verifying...</> : "Verify & Continue"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOtpOpen(false)}
              className="absolute top-3 right-3 text-gray-500"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>

  )
}
// 
