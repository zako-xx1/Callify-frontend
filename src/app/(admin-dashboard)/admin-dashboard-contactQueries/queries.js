import { adminServices } from "@/services/adminServices";
import { bookingServices } from "@/services/bookingServices";
import { useQuery } from "@tanstack/react-query";

const listKey = {
    bookings: 'contact'
}
export const useGetContact = () => {
    return useQuery({
        queryFn: () => adminServices.getContactList(),
        queryKey: [listKey.bookings]
    });
};