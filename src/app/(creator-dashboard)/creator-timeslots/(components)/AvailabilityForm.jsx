'use client'
import React, { useMemo, useEffect } from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { useGetMyAvailability, useUpdateAvailability } from '../queries';
import { ButtonLoader } from '@/app/(components)/Loader';

const DAYS = [
  { key: 'sun', badge: 'S', label: 'Sunday' },
  { key: 'mon', badge: 'M', label: 'Monday' },
  { key: 'tue', badge: 'T', label: 'Tuesday' },
  { key: 'wed', badge: 'W', label: 'Wednesday' },
  { key: 'thu', badge: 'T', label: 'Thursday' },
  { key: 'fri', badge: 'F', label: 'Friday' },
  { key: 'sat', badge: 'S', label: 'Saturday' },
];

// ISO-8601 mapping: Monday=1 ... Sunday=7
const DAY_TO_NUM = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 0 };
const NUM_TO_DAY = { 0: 'sun', 1: 'mon', 2: 'tue', 3: 'wed', 4: 'thu', 5: 'fri', 6: 'sat' };

const DEFAULT_RANGE = { start: '09:00', end: '17:00' };

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function hasOverlap(ranges) {
  if (!ranges || ranges.length <= 1) return false;
  const sorted = [...ranges].sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));
  for (let i = 1; i < sorted.length; i++) {
    if (timeToMinutes(sorted[i].start) < timeToMinutes(sorted[i - 1].end)) return true;
  }
  return false;
}

export default function AvailabilityForm({ onSubmit: onSubmitProp }) {
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { data: myAvailability, isLoading, error } = useGetMyAvailability({
    timeZone: encodeURI(userTimeZone),
  });

  const { mutate: updatedAvailability, isPending } = useUpdateAvailability()
  const { register, control, handleSubmit, getValues, formState: { errors }, reset } = useForm({
    defaultValues: {
      availability: { sun: [], mon: [], tue: [], wed: [], thu: [], fri: [], sat: [] },
    },
    mode: 'onChange',
  });

  function getTimezone(value) {
    const offsetMinutes = new Date().getTimezoneOffset();
    const sign = offsetMinutes > 0 ? "-" : "+";
    const absOffset = Math.abs(offsetMinutes);
    const hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
    const minutes = String(absOffset % 60).padStart(2, "0");
    const timezone = `${value}:00${sign}${hours}:${minutes}`;
    return timezone
  }

  const onSubmit = (values) => {
    const slots = Object.entries(values.availability).flatMap(([dayKey, ranges]) =>
      (ranges || []).map((r) => ({
        dayOfWeek: DAY_TO_NUM[dayKey],
        startTime: getTimezone(r.start),
        endTime: getTimezone(r.end),
      }))
    );
    // console.log(slots, ":the slots");


    const payload = { slots };
    // onSubmitProp?.(payload);
    updatedAvailability(JSON.stringify(payload))
  };

  useEffect(() => {
    const api = myAvailability?.availability;
    if (!Array.isArray(api)) return;

    const next = { sun: [], mon: [], tue: [], wed: [], thu: [], fri: [], sat: [] };
    function removeLastSeconds(timeStr) {
      if (timeStr.endsWith(':00')) {
        return timeStr.slice(0, -3);
      }
      return timeStr;
    }
    api.forEach(({ dayOfWeek, startTime, endTime }) => {
      const key = NUM_TO_DAY[dayOfWeek];
      if (!key) return;
      next[key].push({ start: removeLastSeconds(startTime), end: removeLastSeconds(endTime) });
    });
    console.log(next, "checking next");

    reset({ availability: next });
  }, [myAvailability, reset]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex mx-10 max-w-xl w-full flex-col gap-3 font-sans bg-white shadow-xl rounded-2xl p-8"
      >
        {DAYS.map((d) => (
          <DayRow
            key={d.key}
            day={d}
            control={control}
            register={register}
            getValues={getValues}
            errors={errors}
          />
        ))}

        <div className="mt-2">
          <button type="submit" className="btnPrimary">
            {isPending ? (
              <>
                <ButtonLoader size="small" />
                <div>
                  Saving...
                </div>
              </>
            ) : (
              'Save availability'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function DayRow({ day, control, register, getValues, errors }) {
  const { fields, append, remove } = useFieldArray({ control, name: `availability.${day.key}` });
  const dayRanges = useWatch({ control, name: `availability.${day.key}` }) || [];
  const overlap = useMemo(() => hasOverlap(dayRanges), [dayRanges]);

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ED47FF] text-white font-semibold" title={day.label}>
        {day.badge}
      </div>

      <div className="flex-1 flex md:flex-row flex-col gap-2">
        {fields.length === 0 ? (
          <div className="text-gray-500">Unavailable</div>
        ) : (
          <div className="flex flex-col gap-2">
            {fields.map((field, index) => {
              const startName = `availability.${day.key}.${index}.start`;
              const endName = `availability.${day.key}.${index}.end`;
              const startError = errors?.availability?.[day.key]?.[index]?.start?.message;
              const endError = errors?.availability?.[day.key]?.[index]?.end?.message;

              return (
                <div key={field.id} className="relative flex items-center gap-2">
                  <div className='relative'>


                    <input
                      type="time"
                      step="900"
                      className="h-9 w-28 rounded-md border bg-white text-black border-gray-300 px-2 text-sm"
                      {...register(startName, {
                        required: 'Required',
                        validate: (v) => {
                          const end = getValues(endName);
                          if (end && timeToMinutes(v) >= timeToMinutes(end)) return 'Start must be before end';
                          return true;
                        },
                      })}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    </svg>
                  </div>
                  <span className="px-2 text-gray-500">-</span>
                  <div className='relative'>

                    <input
                      type="time"
                      step="900"
                      className="h-9 w-28 rounded-md border bg-white text-black border-gray-300 px-2 text-sm"
                      {...register(endName, {
                        required: 'Required',
                        validate: (v) => {
                          const start = getValues(startName);
                          if (start && timeToMinutes(v) <= timeToMinutes(start)) return 'End must be after start';
                          return true;
                        },
                      })}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute right-2 cursor-pointer top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    </svg>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    title="Remove time range"
                    className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>

                  {(startError || endError) && (
                    <div className="absolute -bottom-4 left-0 text-xs text-red-600">
                      {startError || endError}
                    </div>
                  )}
                </div>
              );
            })}
            {overlap && (
              <div className="-mt-1 text-xs text-red-600">
                Ranges overlap. Adjust times so they don’t intersect.
              </div>
            )}
          </div>
        )}
        <button
          type="button"
          onClick={() => append(DEFAULT_RANGE)}
          title="Add time range"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-[#ED47FF] text-lg"
        >
          +
        </button>
      </div>


    </div>
  );
}