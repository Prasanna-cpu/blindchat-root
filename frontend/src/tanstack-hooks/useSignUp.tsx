import {useMutation, useQueryClient} from "@tanstack/react-query";
import {signup} from "../api-hooks/api.ts";
import toast from "react-hot-toast";
import {AxiosError} from "axios";

const useSignUp = () => {
    const queryClient = useQueryClient()

    const {isPending, mutate : signUpMutation, error} = useMutation({
        mutationFn : signup,
        onSuccess : () => queryClient.invalidateQueries({
            queryKey : ["authUser"]
        }),
        onError : (error) => {
            toast.error("Login failed : " + ((error as AxiosError)?.response?.data as any)?.message || "An error occurred")
            console.log(error)
        }
    })

    return {signUpMutation, isPending, error}

};

export default useSignUp;