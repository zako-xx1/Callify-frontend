import { bookingServices } from "@/services/bookingServices";
import { useQuery } from "@tanstack/react-query";

const listKey = {
    bookings: 'my-bookings'
}
export const useGetMyBookings = (params) => {
    return useQuery({
        queryFn: () => bookingServices.getMyBookings(params),
        queryKey: [listKey.bookings, params]
    });
};