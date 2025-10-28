import { adminServices } from "@/services/adminServices";
import { bookingServices } from "@/services/bookingServices";
import { useQuery } from "@tanstack/react-query";

const listKey = {
    bookings: 'faqs'
}
export const useGetFaqs = () => {
    return useQuery({
        queryFn: () => adminServices.getFaqsList(),
        queryKey: [listKey.bookings]
    });
};