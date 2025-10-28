import { showErrorToast, showSuccessToast } from "@/app/(components)/Toaster";
import { userServices } from "@/services/userServices";
import { useMutation } from "@tanstack/react-query";

export const useUpdateProfile = () => {
    return useMutation({
        mutationFn: userServices.updateProfile,
        onSuccess: (data) => {
            console.log(data?.success,"successFully update");
            showSuccessToast("Updated Successfully");
            
            if (data?.success == false) {
                showErrorToast("Someting went wrong");
            }
        }
    });
};