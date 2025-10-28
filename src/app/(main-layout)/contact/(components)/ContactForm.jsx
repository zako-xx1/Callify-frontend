'use client'
import { Mail, Phone } from "lucide-react";
import { useContactUs } from "../queries";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { ButtonLoader } from "@/app/(components)/Loader";

const ContactForm = () => {
  const { mutate: creatContactFunc, isPending, isError, isSuccess } = useContactUs()


  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      query: ''
    }
  });
  const onSubmit = (data) => {
    console.log('Form data:', data);
    creatContactFunc({
      name: data?.name,
      email: data?.email,
      query: data?.query
    })
  }
  return (
    <div className="container mx-auto py-12 px-4 md:px-16 w-full">
      <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-8">
        {/* First Column - Contact Information */}
        <div className="space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight text-black">CONTACT US</h2>
            <p className="max-w-[420px] text-black">
              We&apos;re always excited to hear from you. Whether you have a project
              inquiry, a feedback suggestion, or just want to say hello, please
              reach out!
            </p>
          </div>

          <div className="space-y-6 text-gray_shade">
            <h2 className="font-medium text-primary1 text-xl">
              Contact Information
            </h2>
            <div className="flex justify-center md:justify-start items-center gap-3 pl-3">
              <Mail className="h-5 w-5 text-primary2" />
              <a
                href="mailto:info@example.com"
                className="text-sm hover:underline"
              >
                team@callify.tv
              </a>
            </div>
            <div className="flex justify-center md:justify-start items-center gap-3 pl-3">
              <Phone className="h-5 w-5 text-primary2" />
              <a href="tel:+1234567890" className="text-sm hover:underline">
                +44 7709070192
              </a>
            </div>
          </div>
        </div>

        {/* Second Column - Contact Form */}
        <div id="contact-form" className="border border-gray_shade/10 rounded-3xl shadow-lg p-10 w-full md:w-[654px] md:h-[482px]">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div className="space-y-2 flex flex-col">
                <label htmlFor="name" className="text-sm font-medium text-black">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="What's your name?"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters"
                    },
                    pattern: {
                      value: /^[A-Za-z\s]+$/,
                      message: "Name can only contain letters and spaces"
                    }
                  })}
                  className={`rounded-[10px] px-3 h-[50px] border-[1px] outline-none transition-colors ${errors.name
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#737373] bg-white focus:border-[#ED47FF]'
                    }`}
                />
                {errors.name && (
                  <span className="text-red-500 text-xs">{errors.name.message}</span>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2 flex flex-col">
                <label htmlFor="email" className="text-sm font-medium text-black">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="What's your email?"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Please enter a valid email address"
                    }
                  })}
                  className={`rounded-[10px] px-3 h-[50px] border-[1px] outline-none transition-colors ${errors.email
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#737373] bg-white focus:border-[#ED47FF]'
                    }`}
                />
                {errors.email && (
                  <span className="text-red-500 text-xs">{errors.email.message}</span>
                )}
              </div>
            </div>

            {/* Message Field */}
            <div className="space-y-2 flex flex-col">
              <label htmlFor="message" className="text-sm font-medium text-black">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                placeholder="What can we help you with?"
                {...register("query", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters"
                  },
                  maxLength: {
                    value: 500,
                    message: "Message cannot exceed 500 characters"
                  }
                })}
                className={`min-h-[120px] px-3 py-3 border-[1px] rounded-[10px] outline-none transition-colors resize-none ${errors.message
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#737373] focus:border-[#ED47FF]'
                  }`}
              />
              <div className="flex justify-between items-center">
                {errors.message && (
                  <span className="text-red-500 text-xs">{errors.query.message}</span>
                )}
                <span className="text-gray-500 text-xs ml-auto">
                  {watch("query")?.length || 0}/500
                </span>
              </div>
            </div>

            {/* Error Message */}
            {isError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">
                  Failed to send message. Please try again.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button type="submit" className="bg-[#ED47FF] px-[22px] py-[20px] rounded-[10px] text-[18px] font-poppins leading-[120%] font-[500] text-[#040404] flex gap-2 justify-center items-center">{isPending ? (
                <>
                  <ButtonLoader size="small" />
                  <div>
                    Sending...
                  </div>
                </>
              ) : (
                <>
                  <div>
                    Send Message
                  </div>
                  
                </>
              )}</button>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
