'use client'

import Modal from '@/components/Modal';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatBookingDate } from '@/lib/formatBookingDate';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useUpdateUserProfile } from '../queries';



const Utable = ({ handleStatus, status, users ,refetch}) => {
  // In future is we want to add filter 
  // const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  //  const statusOptions = [
  //   { value: 'pending', label: 'Pending' },
  //   { value: 'approved', label: 'Approved' }
  // ];
  const { mutate: updateUserProfile, isPending, isSuccess } = useUpdateUserProfile();
  const tHead = ['Photo', 'Name', 'Category', 'Email', 'Status', 'Sign-up Date', 'Action']


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);


  const handleModal = (creator) => {
    setSelectedCreator(creator);
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCreator(null);
  };

  const handleBlockToggle = (user) => {

    if (user?.isBlocked) {
      console.log(user, "black and and unblack");
      updateUserProfile({ status: 'unblock', id: user._id }, {
        onSettled: () => {
          closeModal()
          if (refetch) { refetch() }
        }
      })

    } else {
      console.log(user, "black and and unblack");
       updateUserProfile({ status: 'block', id: user._id }, {
        onSettled: () => {
          closeModal()
          if (refetch) { refetch() }
        }
      })
    }
  };

  return (
    <div className="">
      <div className="w-full">
        <div className="overflow-x-auto shadow-md shadow-gray-300 rounded-[30px] bg-white p-6"
        >
          {/* Status Filter Dropdown */}

          {/* <Table>
            <TableCaption className="text-black">{users?.length <= 0 && 'No Recent Bookings..'}</TableCaption>
            <TableHeader>
              <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
                {tHead.map((head, i) => (
                  <TableHead key={i}>{head}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {users?.map((cell, i) => (
                <TableRow key={i} className="h-[60px] text-black">
                  <TableCell className="w-[150px]"><Image src={cell?.profilePicture} className='rounded-full w-[50px] h-[50px]' height={50} width={50} /></TableCell>
                  <TableCell>{cell?.name}</TableCell>
                  <TableCell>{cell?.category}</TableCell>
                  <TableCell>{cell?.email}</TableCell>
                  <TableCell><button className={`${cell?.creatorProfileStatus == 'pending' ? 'text-[#854D0E] bg-[#FEF9C3]' : 'bg-[#DCFCE7] text-[#166534]'}  rounded-[20px] px-4 py-1`}>{cell?.creatorProfileStatus}</button></TableCell>
                  <TableCell>{cell?.country}</TableCell>
                  <TableCell className=" text-left "><button className='bg-[#fff] border text-black px-2 py-1 rounded-[8px]' onClick={() => handleModal(cell)}>View</button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table> */}
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <div className="min-w-full">
              <Table className="w-full min-w-[800px]"> {/* ✅ Set minimum width */}
                <TableHeader>
                  <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
                    {tHead.map((head, i) => (
                      <TableHead
                        key={i}
                      >
                        {head}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users?.map((cell, i) => (
                    <TableRow key={cell._id || i} className="h-[60px] text-black ">
                      {/* Photo */}
                      <TableCell className="w-[80px] px-4">
                        <div className="flex justify-center">
                          <Image
                            src={cell?.profilePicture}
                            className='rounded-full w-[50px] h-[50px] object-cover'
                            height={50}
                            width={50}
                            alt={cell?.name || 'User'}

                          />
                        </div>
                      </TableCell>

                      {/* Name */}
                      <TableCell className="min-w-[120px] px-4 font-medium">
                        <div className="truncate" title={cell?.name}>
                          {cell?.name}
                        </div>
                      </TableCell>

                      {/* Category */}
                      <TableCell className="min-w-[120px] px-4">
                        <div className="truncate" title={cell?.category}>
                          {cell?.category || 'N/A'}
                        </div>
                      </TableCell>

                      {/* Email */}
                      <TableCell className="min-w-[200px] px-4 text-sm">
                        <div className="truncate" title={cell?.email}>
                          {cell?.email}
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="min-w-[100px] px-4">
                        <button
                          className={`${cell?.isBlocked === false
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : 'bg-[#FEE2E2] text-[#991B1B]'
                            } rounded-[20px] px-3 py-1 text-xs font-medium whitespace-nowrap`}
                        >
                          {!cell?.isBlocked ? 'Active' : 'Blocked'}
                        </button>
                      </TableCell>


                      {/* Bookings */}
                      <TableCell className="text-left">
                        {formatBookingDate(cell?.createdAt) || 0}
                      </TableCell>

                      {/* Action */}
                      <TableCell className="min-w-[100px] px-4">
                        <button
                          className='bg-white border border-gray-300 text-black px-3 py-1.5 rounded-[8px] hover:bg-[#ED47FF] hover:text-white hover:border-[#ED47FF] hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#ED47FF] focus:ring-opacity-30 transition-all duration-300 ease-in-out font-medium text-sm whitespace-nowrap'
                          onClick={() => handleModal(cell)}
                        >
                          View
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

        </div>
      </div>
      <Modal handleUserBlockToggle={handleBlockToggle} open={isModalOpen} data={selectedCreator} isUserPending={isPending} onClose={closeModal} />
    </div>
  )
}

export default Utable