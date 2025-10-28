import { adminServices } from "@/services/adminServices";
import { bookingServices } from "@/services/bookingServices";
import { useQuery } from "@tanstack/react-query";

const listKey = {
    bookings: 'recenct-creators'
}
export const useGetRecentCreators = () => {
    return useQuery({
        queryFn: () => adminServices.getRecentCreators(),
        queryKey: [listKey.bookings]
    });
};