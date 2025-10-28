import { creatorServices } from "@/services/creatorServices";
import { useQuery } from "@tanstack/react-query";

const listKey = {
    getList: 'list'
}

export const useGetCreatorList = () => {
    return useQuery({
        queryFn: creatorServices.getCreatorsList,
        queryKey: [listKey.getList]
    });
};