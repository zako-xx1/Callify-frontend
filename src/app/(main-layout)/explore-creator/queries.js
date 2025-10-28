'use client'
import { bookingServices } from '@/services/bookingServices';
import { creatorServices } from '@/services/creatorServices';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';

const creatorsKey = {
    getAllCreators: 'creators'
}

export const useGetAllCreators = () => {
    const [data, setData] = useState()
    const mutation = useMutation({
        mutationFn: creatorServices.getCreators,
        onSuccess: (responseData) => {
            setData(responseData); // Store the data in state
        },
    });
    return { ...mutation, data }
};

export const useGetExploreCreators = () => {
    return useQuery({
        queryFn: creatorServices.getExploreCreator,
        queryKey: ['explore-creator'],
    });
};
export const useGetCreatorById = ({ id }) => {
    return useQuery({
        queryFn: () => creatorServices.getCreatorsById(id),
        queryKey: [`${creatorsKey.getAllCreators}/${id}`],
        enabled: !!id // Only run the query if ID exists
    });
};
export const useGetCreatorSlots = ({ id, day, timeZone }) => {
    return useQuery({
        queryFn: () => creatorServices.getCreatorsSlotsById(id, day, timeZone),
        queryKey: [`${creatorsKey.getAllCreators}/${day}`],
        enabled: day != null // Only run the query if day exists
    });
};

export const useCreateBooking = () => {
    return useMutation({
        mutationFn: bookingServices.createBooking,
        onSuccess: () => {
            console.log("booking created succesfully.");
        }
    });
};
