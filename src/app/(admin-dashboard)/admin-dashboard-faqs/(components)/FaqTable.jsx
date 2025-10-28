'use client'

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatBookingDate } from '@/lib/formatBookingDate';



const FaqTable = ({faqs}) => {
  const tHead = [ 'Name','Email', 'Question', 'Date']
  return (
    <div className="">
      <div className="w-full">
        <div className="overflow-x-auto shadow-md shadow-gray-300 rounded-[30px] bg-white p-6"
        >
          <Table >
            <TableCaption className="text-black">{faqs?.length <= 0 && 'No Faqs ..'}</TableCaption>
            <TableHeader>
              <TableRow className="text-[#B5B7C0] text-[14px] font-[500]">
                {tHead.map((head, i) => (
                  <TableHead key={i}>{head}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {faqs?.map((cell, i) => (
                <TableRow key={i} className="h-[60px] text-black">
                  <TableCell>{cell?.userName}</TableCell>
                  <TableCell>{cell?.userEmail}</TableCell>
                  <TableCell>{cell?.question}</TableCell>
                  <TableCell>{formatBookingDate(cell?.createdAt)}</TableCell>
                  {/* <TableCell>{cell?.creatorId?.country}</TableCell> */}
                  {/* <TableCell>
                            {activeTab === 'Completed' ? (
                              <button className="px-3 py-1 rounded bg-[#16C09861] text-[#008767] text-xs font-semibold border-2 border-[#00B087] w-[97px] h-[29px]">
                                Done
                              </button>
                            ) : cell?.allowToJoin ? (
                              <button  className="px-3 py-1 rounded bg-[#ED47FF] text-white text-xs font-semibold border-2 border-[#ED47FF] w-[97px] h-[29px]">
                                Join
                              </button>
                            ) : (
                              <button className="px-3 py-1 rounded bg-gray-300 text-black text-xs font-semibold border-2 border-black w-[97px] h-[29px]">
                                Upcoming
                              </button>
                            )}
                          </TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default FaqTable