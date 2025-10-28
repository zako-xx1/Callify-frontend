import { showErrorToast, showSuccessToast } from "@/app/(components)/Toaster";
import { creatorServices } from "@/services/creatorServices";
import { userServices } from "@/services/userServices";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useUpdateAvailability = () => {
    return useMutation({
        mutationFn: creatorServices.updateCreatorAvalability,
        onSuccess: (data) => {
            console.log(data?.success,"successFully update");
            showSuccessToast("Updated Successfully");
            
            if (data?.success == false) {
                showErrorToast("Someting went wrong");
            }
        }
    });
};

export const useGetMyAvailability = (query) => {
    return useQuery({
        queryFn: () => creatorServices.getMyAvailability(query),
        queryKey: 'myAvailability'
    });
};