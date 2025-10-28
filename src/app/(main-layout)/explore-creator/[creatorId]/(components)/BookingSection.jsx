"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import axios from 'axios';
import arrowR from '../../../../../../public/arrowR.svg';
import backIcons from '../../../../../../public/backIcons.svg';
import { Calendar } from "@/components/ui/calendar"
import { useCreateBooking, useGetCreatorSlots } from "../../queries";
import { API_URL } from "@/lib/config";
import { ButtonLoader } from "@/app/(components)/Loader";
import { showErrorToast } from "@/app/(components)/Toaster";
import { addDays } from "date-fns";
import { useEffect } from "react";
import { formatDateWithTimezone } from "@/lib/formatDate";
const BookingSection = ({ name, data, creatorId }) => {
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const [selectedTime, setSelectedTime] = useState();
  const [date, setDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState();
  const [activeTab, setActiveTab] = useState('0');
  const [message, setMessage] = useState("");
  const [showTimeDropdown, setShowTimeDropdown] = useState(false); // Add this state
  const [timeOptions, setTimeOptions] = useState([]);

  function localHmsToOffsetIso(hms, baseDate = new Date(date)) {
    if (!hms) return '';
    const [hStr, mStr, sStr = '00'] = hms.split(':');
    const toYmd = (d) => {
      if (d instanceof Date) return { y: d.getFullYear(), mo: d.getMonth(), day: d.getDate() };
      if (typeof d === 'string') {
        const [y, m, dd] = d.split('-').map(Number);
        return { y, mo: m - 1, day: dd };
      }
      const now = new Date();
      return { y: now.getFullYear(), mo: now.getMonth(), day: now.getDate() };
    };
    const { y, mo, day } = toYmd(baseDate);
    const local = new Date(y, mo, day, Number(hStr), Number(mStr), Number(sStr), 0);

    const pad = (n) => String(n).padStart(2, '0');
    const tzMin = -local.getTimezoneOffset(); // e.g. +300 for +05:00
    const sign = tzMin >= 0 ? '+' : '-';
    const offH = pad(Math.floor(Math.abs(tzMin) / 60));
    const offM = pad(Math.abs(tzMin) % 60);

    return `${local.getFullYear()}-${pad(local.getMonth() + 1)}-${pad(local.getDate())}` +
      `T${pad(local.getHours())}:${pad(local.getMinutes())}:${pad(local.getSeconds())}` +
      `${sign}${offH}:${offM}`;
  }

  let deDay = date?.getDay()
  const { data: slotsData, isLoading, error } = useGetCreatorSlots({ id: creatorId, day: deDay, timeZone: encodeURI(userTimeZone), });

  const handleBooking = async () => {
    try {
      setLoading(true)
      // Validate required fields
      if (!selectedDuration) {
        alert("Please select a call duration");
        return;
      }

      if (!selectedTime) {
        alert("Please select a time");
        return;
      }

      if (!data?._id) {
        alert("Creator information is missing");
        return;
      }


      // Construct ISO datetime
      const bookingDate = new Date(date);
      const newSelectedTime = localHmsToOffsetIso(selectedTime)
      console.log(newSelectedTime, "my new SelectedTime");

      const [hours, minutes] = selectedTime.split(':').map(Number);

      bookingDate.setHours(hours, minutes, 0, 0);
      const formattedDate = formatDateWithTimezone(bookingDate)
      console.log(formattedDate, "my formatted date");

      const payload = {
        durationMinutes: parseInt(selectedDuration),
        date: formattedDate,
        creatorId: data._id,
        requestDetails: message || "",
      };

      const token = localStorage.getItem('accessToken');

      const response = await axios.post(
        `${API_URL}/v1/bookings/create/booking`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            'authorization': `Bearer ${token}`,
          },
        }
      );

      if (response.data?.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error("Error creating booking:", error);
      if (error.response.data.message == 'Invalid access token') {
        showErrorToast("Please Login before booking")
      }
      showErrorToast(error.response.data.message)
    }
    finally {
      setLoading(false)
    }
  };


  const handleActiveTab = (activeTab, at) => {
    if (activeTab == '0' && selectedDuration == undefined) {
      return
    }
    else if (activeTab == '1' && (date == undefined || selectedTime == undefined)) {
      return
    }
    setActiveTab(at)
  }


  function parseTimeToMinutes(hms) {
    const [h, m, s = '00'] = hms.split(':').map(Number);
    return h * 60 + m + Math.floor((s || 0) / 60);
  }

  function minutesToHms(totalMinutes) {
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:00`;
  }
  function mergeIntervals(intervals) {
    if (!intervals.length) return [];
    const sorted = [...intervals].sort((a, b) => a.start - b.start);
    const merged = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      const curr = sorted[i];
      const last = merged[merged.length - 1];
      if (curr.start <= last.end) last.end = Math.max(last.end, curr.end);
      else merged.push(curr);
    }
    return merged;
  }


  // function buildSlotsFromDay(availability = [], stepMinutes = 30, mode = 'ranges') {
  //   const intervals = availability
  //     .map(({ startTime, endTime }) => ({
  //       start: parseTimeToMinutes(startTime),
  //       end: parseTimeToMinutes(endTime),
  //     }))
  //     .filter(({ start, end }) => start < end);

  //   const merged = mergeIntervals(intervals);
  //   const out = [];

  //   for (const { start, end } of merged) {
  //     for (let t = start; t + stepMinutes <= end; t += stepMinutes) {
  //       const a = minutesToHms(t);
  //       const b = minutesToHms(t + stepMinutes);
  //       if (mode === 'ranges') out.push({ startTime: a, endTime: b });
  //       else out.push(a);
  //     }
  //   }
  //   return out;
  // }


  // useEffect(() => {

  //   const availability = slotsData?.availability;
  //   console.log(availability, "checking on useEffect");

  //   const step = Number(selectedDuration) || 30;
  //   const options = buildSlotsFromDay(availability, step, 'points');
  //   setTimeOptions(options);

  //   // If selected time no longer available for the new day/step, reset it
  //   if (selectedTime && !options.includes(selectedTime)) {
  //     setSelectedTime(undefined);
  //   }
  // }, [slotsData, selectedDuration, date]); // NOTE: depends on selectedDuration, not selectedTime



  // function utcHmsToLocalMinutesOnDate(hms, baseDate) {
  //   const [h, m, s = '00'] = hms.split(':');
  //   const base = baseDate instanceof Date ? baseDate : new Date(baseDate);
  //   const baseStartLocal = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 0, 0, 0, 0);
  //   const asUtc = new Date(Date.UTC(base.getFullYear(), base.getMonth(), base.getDate(), Number(h), Number(m), Number(s)));
  //   return Math.floor((asUtc.getTime() - baseStartLocal.getTime()) / 60000);
  // }

  // function buildSlotsFromDay(availability = [], stepMinutes = 30, mode = 'ranges', baseDate = new Date()) {

  //   const intervals = availability
  //     ?.map(({ startTime, endTime }) => {
  //       const startRaw = utcHmsToLocalMinutesOnDate(startTime, baseDate);
  //       const endRaw = utcHmsToLocalMinutesOnDate(endTime, baseDate);
  //       const start = Math.max(0, startRaw);
  //       const end = Math.min(24 * 60, endRaw);
  //       return { start, end };
  //     })
  //     .filter(({ start, end }) => Number.isFinite(start) && Number.isFinite(end) && start < end);

  //   const merged = mergeIntervals(intervals);
  //   const out = [];

  //   for (const { start, end } of merged) {
  //     for (let t = start; t + stepMinutes <= end; t += stepMinutes) {
  //       const a = minutesToHms(t);
  //       const b = minutesToHms(t + stepMinutes);
  //       if (mode === 'ranges') out.push({ startTime: a, endTime: b });
  //       else out.push(a);
  //     }
  //   }
  //   return out;
  // }
  // useEffect(() => {
  //   const availability = slotsData?.availability;
  //   const step = Number(selectedDuration) || 30;
  //   console.log(availability, step, 'points', date, "before the funtions call options");

  //   const options = buildSlotsFromDay(availability, step, 'points', date);

  //   setTimeOptions(options);

  //   if (selectedTime && !options.includes(selectedTime)) {
  //     setSelectedTime(undefined);
  //   }
  // }, [slotsData, selectedDuration, date]);
function hmsToMinutes(hms) {
  const [h, m, s = '00'] = hms.split(':');
  return Number(h) * 60 + Number(m) + Math.floor(Number(s) / 60);
}

function buildSlotsFromDay(availability = [], stepMinutes = 30, mode = 'ranges') {
  const intervals = availability
    ?.map(({ startTime, endTime }) => {
      const start = hmsToMinutes(startTime);
      const end = hmsToMinutes(endTime);
      return { start, end };
    })
    .filter(({ start, end }) => Number.isFinite(start) && Number.isFinite(end) && start < end);

  const merged = mergeIntervals(intervals);
  const out = [];

  for (const { start, end } of merged) {
    for (let t = start; t + stepMinutes <= end; t += stepMinutes) {
      const a = minutesToHms(t);
      const b = minutesToHms(t + stepMinutes);
      if (mode === 'ranges') out.push({ startTime: a, endTime: b });
      else out.push(a);
    }
  }

  return out;
}

useEffect(() => {
  const availability = slotsData?.availability;
  const step = Number(selectedDuration) || 30;
  console.log(availability, step, 'points', date, "before the funtions call options");

  const options = buildSlotsFromDay(availability, step, 'points');

  setTimeOptions(options);

  if (selectedTime && !options.includes(selectedTime)) {
    setSelectedTime(undefined);
  }
}, [slotsData, selectedDuration, date]);

  useEffect(() => {
    setSelectedTime(undefined);
  }, [date]);

  console.log(timeOptions, "my time options");

  return (
    <div className="mt-[79px] text-black mx-4">
      <h1 className="responsive-headings-text font-akira-expanded text-center uppercase mb-2">
        Book a Call with {name}
      </h1>
      <div className="max-w-[1226px] mx-auto p-6 main-box-shadow mt-[94px] rounded-[10px]">
        {activeTab == '0' && (<>
          <p className="text-[30px] font-semibold mb-6 text-center">
            Select Call Duration
          </p>
          <div className="flex flex-col items-center sm:flex-row gap-6 sm:gap-[42px] justify-center">
            {data?.creatorRates?.map((call, index) => (
              <button key={index} onClick={() => setSelectedDuration(call.minDuration)} className={`flex flex-col items-center  justify-center h-[116px] w-[251px]   border-[1px] rounded-[10px] border-[#DEDDDD] ${call.minDuration === selectedDuration ? 'bg-[#ED47FF] text-white' : 'small-card-gradient'} `}>
                <p className="text-[24px] font-[300]">{call.minDuration} - minutes Call</p>
                <p className="text-[24px] font-[500]">${call.price}</p>
              </button>
            ))}
          </div>
          <div>
            <button
              onClick={() => handleActiveTab(activeTab, '1')}
              className="w-full h-[56px] text-[18px] font-[500] mt-[60px] rounded-[10px] flex justify-center gap-2 mx-auto items-center bg-[#ED47FF] hover:bg-opacity-90 text-black transition-all duration-200"
            >
              Continue
              <Image src={arrowR} alt="Continue" className="ml-1" />
            </button>
          </div>
        </>)}












        {activeTab == '1' && (<>
          <p className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[30px] font-semibold mb-4 sm:mb-6 text-center px-2">
            Select Date and Time
          </p>

          {/* Responsive container - stack on mobile, side-by-side on desktop */}
          <div className="flex flex-col lg:flex-row w-full gap-4 sm:gap-6 lg:gap-[42px] justify-center items-center lg:items-start">

            {/* Calendar container - responsive width */}
            <div className="w-full max-w-[400px] sm:max-w-[450px] lg:w-[500px] border-2 rounded-[10px] border-[#F389FF29]">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="custom-calendar mx-auto w-full  lg:h-[500px] p-2 sm:p-4"
                classNames={{
                  today: `border text-black rounded-[10.43px]`,
                  selected: 'bg-[#ED47FF] text-white rounded-[10.43px]',
                }}
                disabled={{ before: new Date() }}
              />
            </div>

            {/* Mobile: Dropdown Time Selection */}
            <div className="w-full max-w-[400px] sm:max-w-[450px] lg:hidden space-y-4">
              <div className="p-4 sm:p-6 border-2 rounded-[10px] border-[#F389FF29] bg-white">
                <h3 className="text-[18px] sm:text-[20px] font-[500] text-[#333333] mb-4">
                  Available Time Slots
                </h3>

                {/* Time Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    className="w-full px-4 py-3 text-left bg-white border-2 border-[#EBEBEB] rounded-[10px] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ED47FF] focus:border-[#ED47FF] transition-all duration-200 flex items-center justify-between"
                    onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                  >
                    <span className={`text-[16px] sm:text-[18px] font-[500] ${selectedTime ? 'text-black' : 'text-gray-500'}`}>
                      {selectedTime || 'Select a time'}
                    </span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${showTimeDropdown ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {showTimeDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-white border-2 border-[#EBEBEB] rounded-[10px] shadow-lg max-h-[300px] overflow-y-auto">
                      <div className="py-1">
                        {timeOptions?.map((time, index) => (
                          <button
                            key={index}
                            type="button"
                            className={`w-full px-4 py-3 text-left text-[16px] sm:text-[18px] font-[500] hover:bg-[#ED47FF33] transition-colors duration-200 ${selectedTime === time ? 'bg-[#ED47FF33] text-black' : 'text-gray-700'
                              }`}
                            onClick={() => {
                              // const isoTime = localHmsToOffsetIso(time)
                              setSelectedTime(time);
                              setShowTimeDropdown(false);
                            }}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Selected Time Display */}
                {selectedTime && (
                  <div className="mt-4 p-3 bg-[#ED47FF10] border border-[#ED47FF33] rounded-[10px]">
                    <p className="text-[14px] sm:text-[16px] text-[#333333]">
                      <span className="font-[500]">Selected Time:</span> {selectedTime}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop: Original Scrollable List */}
            {timeOptions.length > 0 && <div className="hidden  w-[315px] border-2 rounded-[10px] lg:flex flex-col gap-2 h-[500px] overflow-y-scroll py-[20px] px-[20px] border-[#F389FF29]">
              {timeOptions?.map((time, index) => (
                <div
                  key={index}
                  className={`border hover:bg-[#ED47FF33] cursor-pointer rounded-[13px] text-[18.57px] font-[500] border-[#EBEBEB] min-h-[53px] w-full text-black flex items-center justify-center transition-all duration-200 ${selectedTime == time ? 'bg-[#ED47FF33]' : ''}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </div>
              ))}
            </div>
            }
            {timeOptions?.length == 0 && (<p className="text-black border-[#F389FF29] border-2 rounded-[12px] p-2">Creator Not Available</p>)}
          </div>

          {/* Responsive buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-[30px] sm:mt-[40px] px-4">
            <button
              onClick={() => handleActiveTab(activeTab, '2')}
              className="w-full sm:w-[221.5px] h-[52px] sm:h-[56px] bg-[#ED47FF] flex justify-center items-center rounded-[10px] font-[500] gap-2 text-black hover:bg-opacity-90 transition-all duration-200 text-[16px] sm:text-[18px]"
            >
              Continue
              <Image src={arrowR} alt="Continue" className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setActiveTab('0')}
              className="w-full sm:w-[181px] flex justify-center items-center gap-2 rounded-[10px] border border-[#040404] font-[500] h-[52px] sm:h-[56px] hover:bg-gray-100 transition-all duration-200 text-[16px] sm:text-[18px]"
            >
              <Image src={backIcons} alt="Back" className="w-4 h-4 sm:w-5 sm:h-5" />
              Back
            </button>


          </div>
        </>)}
        {activeTab == '2' && (<>
          <div className="flex flex-col gap-9">
            <div className="p-6 min-h-[120px] rounded-[14px] shadow-md border border-[#F389FF29] bg-white">
              <p className="text-[28px] font-[500] text-[#333333]">Request a Detail</p>

              <p className="text-[22px] mt-[24px] font-[500] text-[#444444]">Instruction for {name}</p>
              <textarea
                className="w-full outline-none p-4 mt-3 rounded-[10px] border border-[#E0E0E0] focus:border-[#ED47FF] focus:ring-2 focus:ring-[#ED47FF20] transition-all duration-200 h-[120px] resize-none text-[16px]"
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <button
            onClick={() => handleBooking()}
            className="w-full h-[56px] text-[18px] font-[500] mt-[60px] rounded-[10px] flex justify-center gap-2 mx-auto items-center bg-[#ED47FF] hover:bg-opacity-90 text-black transition-all duration-200">
            {loading ? (
              <>
                <ButtonLoader size="small" />
                <div>
                  Joining...
                </div>
              </>
            ) : (<>
              Continue to Payment
              <Image src={arrowR} alt="Continue" className="ml-1" />
            </>)}

          </button>
          <button
            onClick={() => setActiveTab('1')}
            className="w-full mt-3 flex justify-center items-center gap-2 rounded-[10px] border border-[#040404] font-[500] h-[52px] sm:h-[56px] hover:bg-gray-100 transition-all duration-200 text-[16px] sm:text-[18px]"
          >
            <Image src={backIcons} alt="Back" className="w-4 h-4 sm:w-5 sm:h-5" />
            Back
          </button>
        </>)}
      </div>
    </div>
  );
};

export default BookingSection;
