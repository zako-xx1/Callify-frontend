import { adminServices } from "@/services/adminServices";
import { bookingServices } from "@/services/bookingServices";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const listKey = {
    bookings: 'creators'
}
export const useGetCreators = (status) => {
    return useQuery({
        queryFn: () => adminServices.getCreators(status),
        queryKey: [listKey.bookings, status]
    });
};

export const useUpdateCreatorProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (body) => adminServices.upadteCreatorProfile(body),
        onSuccess: (data) => {
            if (data?.status == true) {
                console.log(data?.success, "successFully update");
                showSuccessToast("Updated Successfully");
                queryClient.invalidateQueries([listKey.bookings, 'pending']);
                queryClient.invalidateQueries([listKey.bookings, 'approved']);
                
            }
            

            if (data?.success == false) {
                showErrorToast("Someting went wrong");
            }
        }
    });
};