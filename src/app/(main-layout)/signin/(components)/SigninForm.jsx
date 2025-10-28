"use client";

import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { Label, Button, Input } from "@/components/ui/";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import arrowR from '../../../../../public/arrowR.svg';
import { useForm } from "react-hook-form";
import { useLogin } from "../queries";
import { signIn } from "next-auth/react";
import { ButtonLoader } from "@/app/(components)/Loader";
export default function SigninForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending, isError, isSuccess } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = (data) => {
    login({
      email: data.email,
      password: data.password
    })
  };

  return (
    <div className="px-4 text-black">
      <div className="mx-auto  w-full max-w-[700px] space-y-6 rounded-xl border-2 border-primary2 p-6 shadow-sm my-12">
        <h1 className="responsive-headings-text font-bold text-center font-akira-expanded">SIGN IN</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 join-from">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <input
              type="email"
              placeholder="youremail@gmail.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Invalid email address"
                }
              })}
              className={`form-inputs ${errors.email && '!border-red-500'}`} />
            {errors.email && <p className="!text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div className="relative space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="*********"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters long"
                  }
                })}
                className={`form-inputs pr-10 ${errors.password && '!border-red-500'}`} />
              {errors.password && <p className="!text-red-500 text-sm mt-1">{errors.password.message}</p>}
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
            className="btnPrimary flex justify-center items-center w-full py-3 rounded-[10px] mt-4"
          >
            {isPending ? (
              <>
                <ButtonLoader size="small" />
                <span className="ml-2">Signing In...</span>
              </>
            ) : (
              <>
                SIGN IN <Image src={arrowR} alt="Continue" className="ml-1" />
              </>
            )}
          </button>
          <div className="flex justify-center items-center gap-4">
            <Link href={"/signup"} className="underline">
              Don&apos;t have an account
            </Link>
          </div>
        </form>

        {/* <div className="relative">
          <div className="relative flex justify-center text-base uppercase">
            <span className="">OR</span>
          </div>
        </div> */}

        {/* <div className="flex flex-col justify-center items-center gap-4">
          <Button
            type="button"
            className="w-full rounded-[10px] bg-primary1 text-white"
            onClick={async () => {
              try {
                console.log("Attempting Google sign in...");
                const res = await signIn();
                console.log("Sign in result:", res);
              } catch (error) {
                console.error("Google sign in error:", error);
              }
            }}
          >
            <FcGoogle className="h-4 w-4 mr-2" />
            Continue with Google
          </Button>
        </div> */}
      </div>
    </div>

  );
}
