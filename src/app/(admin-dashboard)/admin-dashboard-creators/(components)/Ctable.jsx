'use client'

import Modal from '@/components/Modal';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useUpdateCreatorProfile } from '../queries';



const Ctable = ({ handleStatus, status, creators, refetch }) => {
  const { mutate: updateCreatorProfile, isPending, isSuccess } = useUpdateCreatorProfile();

  const handleUpdateCreatorProfile = (id, status) => {
    console.log(id, status, "the id and status");

    updateCreatorProfile({
      creatorId: id,
      status: status
    },{onSettled:()=>{
      closeModal()
      if(refetch){refetch()}
    }})
  }
  const tHead = ['Photo', 'Name', 'Category', 'Email', 'Status', 'Country', 'Action'];
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const handleModal = (creator) => {
    setSelectedCreator(creator);
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCreator(null);
  };


  return (
    <div className="">
      <div className="w-full">
        <div className="overflow-x-auto shadow-md shadow-gray-300 rounded-[30px] bg-white p-6"
        >
          {/* Status Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-white border  border-gray-300 !rounded-[12px] px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#ED47FF] focus:ring-opacity-20 transition-all"
            >
              <span>{status}</span>
              <span className="text-[#ED47FF] font-semibold">
                {/* {statusOptions.find(option => option.value === statusFilter)?.label} */}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        // setStatusFilter(option.value);
                        handleStatus(option.value)
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${status === option.value
                        ? 'bg-[#ED47FF] bg-opacity-10 text-[#ED47FF] font-medium'
                        : 'text-gray-700'
                        }`}
                    >
                      {option.label}
                      {status == option.value && (
                        <span className="ml-2 text-[#ED47FF]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Table className="min-h-[50px]">
            <TableCaption className="text-black">{creators?.length <= 0 && 'Not Available..'}</TableCaption>
            <TableHeader>
              <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
                {tHead.map((head, i) => (
                  <TableHead key={i}>{head}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {creators?.map((cell, i) => (
                <TableRow key={i} className="h-[60px] text-black">
                  <TableCell className="w-[150px]"><Image src={cell?.profilePicture} className='rounded-full w-[50px] h-[50px]' height={50} width={50} /></TableCell>
                  <TableCell>{cell?.name}</TableCell>
                  <TableCell>{cell?.category}</TableCell>
                  <TableCell>{cell?.email}</TableCell>
                  <TableCell><button className={`${cell?.creatorProfileStatus == 'pending' ? 'text-[#854D0E] bg-[#FEF9C3]' : 'bg-[#DCFCE7] text-[#166534]'}  rounded-[20px] px-4 py-1`}>{cell?.creatorProfileStatus}</button></TableCell>
                  <TableCell>{cell?.country}</TableCell>
                  <TableCell className=" text-left "><button className='bg-white border border-gray-300 text-black px-3 py-1.5 rounded-[8px] hover:bg-[#ED47FF] hover:text-white hover:border-[#ED47FF] hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#ED47FF] focus:ring-opacity-30 transition-all duration-300 ease-in-out font-medium text-sm whitespace-nowrap' onClick={() => handleModal(cell)}>View</button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      <Modal open={isModalOpen} handleUpdateCreatorProfile={handleUpdateCreatorProfile} creator={selectedCreator}  isPending={isPending} data={selectedCreator} onClose={closeModal} />
    </div>
  )
}

export default Ctable