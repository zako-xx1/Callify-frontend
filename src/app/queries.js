import { creatorServices } from "@/services/creatorServices";
import { userServices } from "@/services/userServices";
import { useQuery } from "@tanstack/react-query";

const myDetails = {
    detail: 'details'
}

export const useGetMyDetails = () => {
    return useQuery({
        queryFn: userServices.getMyDtails,
        queryKey: [myDetails.detail]
    });
};