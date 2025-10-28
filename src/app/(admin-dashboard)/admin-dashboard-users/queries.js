import { adminServices } from "@/services/adminServices";
import { bookingServices } from "@/services/bookingServices";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const listKey = {
    bookings: 'users'
}
export const useGetUsers = (status) => {
    return useQuery({
        queryFn: () => adminServices.getUsers(status),
        queryKey: [listKey.bookings, status]
    });
};

export const useUpdateUserProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(data)=> adminServices.upadteUserProfile(data),
        onSuccess: (data) => {
            if (data?.status == true) {
                console.log(data?.success, "successFully update");
                showSuccessToast("Updated Successfully");
                queryClient.invalidateQueries([listKey.bookings])
            }
            

            if (data?.success == false) {
                showErrorToast("Someting went wrong");
            }
        }
    });
};