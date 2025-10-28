'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { Eye, EyeOff, Shield } from "lucide-react"
import { useAdminLogin } from "../queries"
import { ButtonLoader } from "@/app/(components)/Loader"

export default function AdminLoginForm() {
  const { mutate: adminLogin, isPending, isError, isSuccess } = useAdminLogin();

  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  //   const { mutate: adminLogin, isPending } = useAdminLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    adminLogin({
      email: data.email,
      password: data.password,
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Admin Identifier */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-2 rounded-lg text-sm">
          <Shield size={16} />
          <span className="font-medium">Administrator Access Only</span>
        </div>
      </div>

      {/* Email Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Admin Email
        </label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address"
            }
          })}
          className="w-full text-black bg-white px-4 py-3 border border-gray-300 rounded-[10px] focus:ring-2 focus:ring-[#ED47FF] focus:border-transparent outline-none transition-all"
          placeholder="admin@callify.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Admin Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
            className="w-full  text-black bg-white px-4 py-3 pr-12 border border-gray-300 rounded-[10px] focus:ring-2 focus:ring-[#ED47FF] focus:border-transparent outline-none transition-all"
            placeholder="Enter admin password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Login Button */}
      <button
        type="submit"
        // disabled={isPending}
        className="w-full bg-[#ED47FF] hover:bg-[#d63df0] text-white py-3 px-4 rounded-[10px] font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <ButtonLoader size="small" />
            <span className="ml-2">Signing In...</span>
          </>
        ) : (
          <>
            <Shield size={20} />
            Sign in as Admin
          </>
        )}
        {/* <Shield size={20} />
            Sign in as Admin */}
      </button>

      {/* Security Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
        <div className="flex items-start gap-2">
          <div className="text-yellow-600">⚠️</div>
          <div className="text-yellow-800 text-sm">
            <p className="font-medium">Security Notice</p>
            <p className="mt-1">This portal is restricted to authorized administrators only. All access attempts are logged and monitored.</p>
          </div>
        </div>
      </div>
    </form>
  )
}