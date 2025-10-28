import { userServices } from "@/services/userServices";
import { useMutation } from "@tanstack/react-query";

export const useAskQuery = () => {
    return useMutation({
        mutationFn: userServices.askQuestion,
    });
};