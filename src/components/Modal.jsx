// 'use client'
// import React from 'react'
// import {
//     Dialog,
//     DialogContent,
// } from "@/components/ui/dialog"
// import { Mail, MapPin, Phone, Star, Users, } from 'lucide-react'
// import { ButtonLoader } from '@/app/(components)/Loader'
// const Modal = ({ open, onClose, data, handleUpdateCreatorProfile, isPending, handleUserBlockToggle,isUserPending }) => {


//     return (
//         <Dialog open={open} onOpenChange={onClose} className="">
//             {/* <DialogTrigger>Open</DialogTrigger> */}
//             <DialogContent className="bg-white h-screen overflow-y-scroll">
//                 <div className="space-y-6 ">
//                     {/* Profile Header */}
//                     <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-gray-50 rounded-lg">
//                         <div className="relative">
//                             {/* <Image
//                                 src={data?.profilePicture || "/placeholder-avatar.png"}
//                                 alt={data?.name}
//                                 width={80}
//                                 height={80}
//                                 className="rounded-full border-4 border-white shadow-md object-cover"
//                                 onError={(e) => {
//                                     e.target.src = "/placeholder-avatar.png"
//                                 }}
//                             /> */}
//                             {/* <div className="absolute -bottom-1 -right-1">
//                                 <span className={getStatusBadge(data?.creatorProfileStatus)}>
//                                     {data?.creatorProfileStatus?.charAt(0).toUpperCase() +
//                                         data?.creatorProfileStatus?.slice(1) || 'Pending'}
//                                 </span>
//                             </div> */}
//                         </div>

//                         <div className="flex-1">
//                             <h3 className="text-xl font-bold text-gray-900">{data?.name}</h3>
//                             <p className="text-gray-600 text-sm">{data?.category || 'No category specified'}</p>
//                             <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
//                                 <div className="flex items-center gap-1">
//                                     <Users className="w-4 h-4" />
//                                     <span>{data?.bookingCount || 0} bookings</span>
//                                 </div>
//                                 <div className="flex items-center gap-1">
//                                     <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                                     <span>{data?.overallRating || 'No rating'}</span>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Contact Information */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div className="space-y-3">
//                             <h4 className="font-semibold text-gray-800 border-b pb-2">Contact Information</h4>

//                             <div className="flex items-center gap-3 text-sm">
//                                 <Mail className="w-4 h-4 text-gray-500" />
//                                 <span className="text-gray-700">{data?.email}</span>
//                             </div>

//                             {data?.phone && (
//                                 <div className="flex items-center gap-3 text-sm">
//                                     <Phone className="w-4 h-4 text-gray-500" />
//                                     <span className="text-gray-700">{data?.phone}</span>
//                                 </div>
//                             )}

//                             {data?.country && (
//                                 <div className="flex items-center gap-3 text-sm">
//                                     <MapPin className="w-4 h-4 text-gray-500" />
//                                     <span className="text-gray-700">{data?.country}</span>
//                                 </div>
//                             )}
//                         </div>

//                         <div className="space-y-3">
//                             <h4 className="font-semibold text-gray-800 border-b pb-2">Profile Information</h4>

//                             {/* {data?.createdAt && (
//                                 <div className="flex items-center gap-3 text-sm">
//                                     <Calendar className="w-4 h-4 text-gray-500" />
//                                     <span className="text-gray-700">
//                                         Joined: {new Date(data?.createdAt).toLocaleDateString()}
//                                     </span>
//                                 </div>
//                             )} */}

//                             <div className="text-sm">
//                                 <span className="text-gray-500">Gender: </span>
//                                 <span className="text-gray-700">{data?.gender || 'Not specified'}</span>
//                             </div>

//                             <div className="text-sm">
//                                 <span className="text-gray-500">Verified: </span>
//                                 <span className={data?.isVerified ? 'text-green-600' : 'text-red-600'}>
//                                     {/* {data?.isVerified ? 'Yes' : 'No'} */}
//                                 </span>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Bio Section */}
//                     {data?.bio && (
//                         <div className="space-y-2">
//                             <h4 className="font-semibold text-gray-800 border-b pb-2">About</h4>
//                             <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 p-3 rounded-lg">
//                                 {data?.bio}
//                             </p>
//                         </div>
//                     )}

//                     {/* Creator Rates */}
//                     {data?.creatorRates && data?.creatorRates.length > 0 && (
//                         <div className="space-y-2">
//                             <h4 className="font-semibold text-gray-800 border-b pb-2">Service Rates</h4>
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                                 {data?.creatorRates.map((rate, index) => (
//                                     <div key={index} className="bg-gray-50 p-3 rounded-lg">
//                                         <div className="text-sm font-medium text-gray-800">{rate.duration} minutes</div>
//                                         <div className="text-lg font-bold text-[#ED47FF]">${rate.price}</div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}

//                     {/* Action Buttons */}
//                     <div className="flex justify-end gap-3 pt-4 border-t">
//                         <button
//                             onClick={onClose}
//                             className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                         >
//                             Close
//                         </button>

//                         {data?.creatorProfileStatus === 'pending' && data?.role == 'creator' && (
//                             <>
//                                 <button onClick={() => handleUpdateCreatorProfile(data?._id, 'rejected')} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
//                                     Reject
//                                 </button>
//                                 <button onClick={() => handleUpdateCreatorProfile(data?._id, 'approved')} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
//                                     {isPending ? <div className='flex justify-center items-center gap-1'>
//                                         <ButtonLoader size="small" />
//                                         Approving...
//                                     </div> : 'Approve'}
//                                 </button>
//                             </>
//                         )}

//                         {data?.role === 'user' && (
//                             <button
//                                 onClick={() => handleUserBlockToggle(data)}
//                                 className={`px-4 py-2 rounded-lg transition-colors font-medium ${data?.isBlocked
//                                     ? 'bg-green-500 text-white hover:bg-green-600'
//                                     : 'bg-red-500 text-white hover:bg-red-600'
//                                     }`}
//                             >{
//                                     isUserPending ? <>
//                                         <ButtonLoader /> <span>updating</span></> : data?.isBlocked ? 'Unblock' : 'Block'
//                                 }
//                             </button>
//                         )}
//                         {/* {data?.creatorProfileStatus === 'approved' && (
//                             <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors">
//                                 Revoke Access
//                             </button>
//                         )} */}
//                     </div>
//                 </div>
//             </DialogContent>
//         </Dialog>
//     )
// }

// export default Modal


'use client'
import React from 'react'
import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog"
import { Mail, MapPin, Phone, Star, Users, Calendar, Shield, Instagram } from 'lucide-react'
import { ButtonLoader } from '@/app/(components)/Loader'
import Image from 'next/image'

const Modal = ({ open, onClose, data, handleUpdateCreatorProfile, isPending, handleUserBlockToggle, isUserPending }) => {

    const getStatusBadge = (status) => {
        const baseClasses = "px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-2"

        switch (status) {
            case 'approved':
                return `${baseClasses} bg-green-100 text-green-700 border border-green-200`
            case 'pending':
                return `${baseClasses} bg-yellow-100 text-yellow-700 border border-yellow-200`
            case 'rejected':
                return `${baseClasses} bg-red-100 text-red-700 border border-red-200`
            default:
                return `${baseClasses} bg-gray-100 text-gray-700 border border-gray-200`
        }
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <Dialog open={open} onOpenChange={onClose} className="">
            <DialogContent className="bg-white max-h-screen overflow-y-scroll max-w-4xl">
                <div className="space-y-6 p-6">
                    {/* Profile Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                        <div className="relative">
                            <Image
                                src={data?.profilePicture || "/placeholder-avatar.png"}
                                alt={data?.name || 'User'}
                                width={100}
                                height={100}
                                className="rounded-full border-4 border-white shadow-lg object-cover"

                            />
                            {data?.role == 'creator' && (

                                <div className="absolute -bottom-2 -right-2">
                                    <span className={getStatusBadge(data?.creatorProfileStatus)}>
                                        {data?.creatorProfileStatus?.charAt(0).toUpperCase() +
                                            data?.creatorProfileStatus?.slice(1) || 'N/A'}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-2xl font-bold text-gray-900">{data?.name}</h3>
                                {data?.isVerified && (
                                    <Shield className="w-5 h-5 text-blue-500" />
                                )}
                            </div>

                            {data?.role == 'creator' && (

                                <p className="text-lg text-[#ED47FF] font-medium mb-3">{data?.category || 'No category specified'}</p>
                            )}
                            {/* <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    <span>{data?.bookingCount || 0} bookings</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span>{data?.overallRating || 0}/5</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    
                                    <span>{data?.largestFollowerCount?.count || 0} followers</span>
                                </div>
                            </div> */}
                        </div>
                    </div>

                    {/* Contact & Profile Information */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Contact Information */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h4 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Contact Information</h4>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-gray-500" />
                                    <span className="text-gray-700">{data?.email}</span>
                                </div>

                                {data?.phone && (
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-gray-500" />
                                        <span className="text-gray-700">{data?.phone}</span>
                                    </div>
                                )}

                                {data?.country && (
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-5 h-5 text-gray-500" />
                                        <span className="text-gray-700 capitalize">
                                            {data?.country.replace('-', ' ')}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Profile Information */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h4 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Profile Information</h4>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-gray-500" />
                                    <div>
                                        <span className="text-gray-500 text-sm">Joined: </span>
                                        <span className="text-gray-700">{formatDate(data?.createdAt)}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="w-5 h-5 text-center text-gray-500">👤</span>
                                    <div>
                                        <span className="text-gray-500 text-sm">Gender: </span>
                                        <span className="text-gray-700 capitalize">{data?.gender || 'Not specified'}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="w-5 h-5 text-center text-gray-500">🛡️</span>
                                    <div>
                                        <span className="text-gray-500 text-sm">Account Status: </span>
                                        <span className={`font-medium ${data?.isBlocked ? 'text-red-600' : 'text-green-600'}`}>
                                            {data?.isBlocked ? 'Blocked' : 'Active'}
                                        </span>
                                    </div>
                                </div>

                                {/* <div className="flex items-center gap-3">
                                    <Shield className="w-5 h-5 text-gray-500" />
                                    <div>
                                        <span className="text-gray-500 text-sm">Verified: </span>
                                        <span className={data?.isVerified ? 'text-green-600' : 'text-red-600'}>
                                            {data?.isVerified ? 'Yes' : 'No'}
                                        </span>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>

                    {/* Bio Section */}
                    {data?.bio && (
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h4 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">About</h4>
                            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                                {data?.bio}
                            </p>
                        </div>
                    )}

                    {/* Creator Rates */}
                    {data?.creatorRates && data?.creatorRates.length > 0 && (
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h4 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Service Rates</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {data?.creatorRates.map((rate, index) => (
                                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 p-4 rounded-lg">
                                        <div className="text-sm font-medium text-gray-800 mb-1">
                                            {rate.minDuration} minutes
                                        </div>
                                        <div className="text-xl font-bold text-[#ED47FF]">
                                            ${rate.price}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            ${(rate.price / rate.minDuration).toFixed(2)}/min
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Social Media Info */}
                    {data?.socialLinks && (
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h4 className="font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Social Links</h4>
                            <div className="flex items-center gap-3 bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg">
                                {/* <Instagram className="w-6 h-6 text-pink-500" /> */}
                                {Object.entries(data?.socialLinks || {}).map(([platform, url]) => (
                                    <div key={platform} className="mb-3">
                                        <div className="font-medium text-gray-800 capitalize">
                                            {platform}
                                        </div>
                                        <div className="text-lg font-bold text-[#ED47FF] break-words">
                                            {url}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap justify-end gap-3 pt-6 border-t border-gray-200">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        >
                            Close
                        </button>

                        {data?.creatorProfileStatus === 'pending' && data?.role === 'creator' && (
                            <>
                                <button
                                    onClick={() => handleUpdateCreatorProfile(data?._id, 'rejected')}
                                    className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                                    disabled={isPending}
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => handleUpdateCreatorProfile(data?._id, 'approved')}
                                    className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                                    disabled={isPending}
                                >
                                    {isPending ? (
                                        <div className='flex justify-center items-center gap-2'>
                                            <ButtonLoader size="small" />
                                            Approving...
                                        </div>
                                    ) : 'Approve'}
                                </button>
                            </>
                        )}

                        {data?.role === 'user' && (
                            <button
                                onClick={() => handleUserBlockToggle(data)}
                                className={`px-6 py-2 rounded-lg transition-colors font-medium ${data?.isBlocked
                                    ? 'bg-green-500 text-white hover:bg-green-600'
                                    : 'bg-red-500 text-white hover:bg-red-600'
                                    }`}
                                disabled={isUserPending}
                            >
                                {isUserPending ? (
                                    <div className='flex justify-center items-center gap-2'>
                                        <ButtonLoader size="small" />
                                        <span>Updating...</span>
                                    </div>
                                ) : (
                                    data?.isBlocked ? 'Unblock User' : 'Block User'
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default Modal