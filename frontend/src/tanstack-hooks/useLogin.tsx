import {useMutation, useQueryClient} from "@tanstack/react-query";
import {login} from "../api-hooks/api.ts";
import toast from "react-hot-toast";
import {AxiosError} from "axios";

const useLogin = () => {
    const queryClient = useQueryClient()

    const {mutate, isPending, error} = useMutation({
        mutationFn : login,
        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey: ["authUser"]
            }).then(r => console.log(r))
        },
        onError : (error) => {
            toast.error("Login failed : " + ((error as AxiosError)?.response?.data as any)?.message || "An error occurred")
            console.log(error)
        }
    })

    return {loginMutation : mutate, isPending, error}
};

export default useLogin;