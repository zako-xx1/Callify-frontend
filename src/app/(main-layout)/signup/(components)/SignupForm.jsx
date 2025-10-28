"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Label } from "@/components/ui/";
import { Eye, EyeOff } from "lucide-react";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { useSendOtp, useSignup, useVerifyOtp } from "../queries";
import { ButtonLoader } from "@/app/(components)/Loader";

export default function SignupForm() {
  const { mutate: sendOtpfunc, isPending: sendingOtp } = useSendOtp();
  const { mutate: signupMutate, isPending: signingUp } = useSignup();
  const { mutate: verifyMutate, isPending: veifyingOtp } = useVerifyOtp();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  // OTP modal state
  const [otpOpen, setOtpOpen] = useState(false);
  const [savedForm, setSavedForm] = useState(null);
  const [emailForOtp, setEmailForOtp] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const otpInputsRef = useRef([]);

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
          savedForm.role = 'user'
          signupMutate({ savedForm, token })
          setOtpValues(["", "", "", ""]);
        },
        onError: (error) => {
          setOtpOpen(false)
          setOtpValues(["", "", "", ""]);
        },

      })
  };

  return (
    <div className="px-4 text-[#040404]">
      <div className="mx-auto w-full max-w-[700px] space-y-6 rounded-xl border-2 border-[#ED47FF] p-6 shadow-xl my-12 bg-white">
        <h1 className="responsive-headings-text font-bold text-center font-akira-expanded" >
          SIGN UP
        </h1>

        <form onSubmit={handleSubmit(handleSendOtp)} className="join-from space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <input
              {...register("name", { required: "name is required" })}
              id="name"
              placeholder="Your name"
              className={`form-inputs ${errors.name ? "!border-red-500" : ""}`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <input
              {...register("phone", { required: "phone is required" })}
              type="tel"
              placeholder="(555) 555-1234"
              className={`form-inputs ${errors.phone ? "!border-red-500" : ""}`}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div> */}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <input
              type="email"
              placeholder="youremail@gmail.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email address" },
              })}
              className={`form-inputs ${errors.email ? "!border-red-500" : ""}`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div className="relative space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="*********"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password must be at least 8 characters long" },
                })}
                className={`form-inputs pr-10 ${errors.password ? "!border-red-500" : ""}`}
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
              <button
                type="button"
                className="absolute inset-y-0 right-2 flex items-center text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btnPrimary flex gap-2 justify-center items-center w-full py-3 rounded-[10px] mt-4"
            disabled={sendingOtp || signingUp}
          >
            {(sendingOtp || signingUp) ? (
              <>
                <ButtonLoader size="small" />
                <span>Signing up...</span>
              </>
            ) : (
              <>
                SIGN UP <BsArrowRightCircleFill size={20} />
              </>
            )}
          </button>

          <div className="flex justify-center items-center gap-4">
            <Link href="/signin" className="underline text-[#040404]">
              Already have an account
            </Link>
          </div>
        </form>

        {/* <div className="relative">
          <div className="relative flex justify-center text-base uppercase">
            <span className="">OR</span>
          </div>
        </div> */}

        {/* <div className="flex flex-col justify-center items-center gap-4">
          <button className="w-full rounded-[10px] bg-[#040404] text-white py-3 flex items-center justify-center gap-3">
            <FcGoogle className="h-4 w-4" />
            Continue with Google
          </button>
        </div> */}
      </div>

      {/* OTP Modal */}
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
                  className="w-12 h-12 bg-white text-center text-xl border-[#ED47FF] border rounded-lg focus:border-[#ED47FF] focus:ring-0"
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
  );
}