import {useQuery} from "@tanstack/react-query";
import {getAuthUser} from "../api-hooks/api.ts";

const useAuthUser = () => {
    const query = useQuery({
        queryKey : ["authUser"],
        queryFn : getAuthUser,
        retry : false
    })
    console.log("Auth User Query : ", query.data)
    console.log(`Auth User : ${query?.data?.data?.user}`)

    return {
        isLoading : query.isLoading,
        authUser : query?.data?.data?.user
    }

};

export default useAuthUser;