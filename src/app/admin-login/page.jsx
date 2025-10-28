
'use client'
import AdminLoginForm from './(components)/AdminLoginForm'
import '@/app/globals.css'
export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <img src="/3d logo.png" alt="Logo" className="h-12 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
            <p className="text-gray-600 mt-2">Secure administrator access</p>
          </div>
          
          <AdminLoginForm />
        </div>
      </div>
    </div>
  )
}