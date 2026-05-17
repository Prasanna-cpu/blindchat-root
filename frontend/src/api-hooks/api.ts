import {axiosInstance} from "../axios/axios.ts";

export const signup = async (signUpData:any) =>{
    const response = await axiosInstance.post("/auth/signup",signUpData)
    console.log(response.data)
    if(response.data?.data?.user){
        window.location.href = "/"
    }
    return response.data
}


export const getAuthUser = async () => {
    try{
        const response = await axiosInstance.get("/auth/me")
        console.log(response.data)
        return response.data
    }
    catch (e) {
        console.log("Error in getAuthUser :", e)
        return null
    }
}

export const completeOnboarding = async (userData:any) => {
    const response = await axiosInstance.post("/auth/onboard",userData)
    console.log(response.data)
    return response.data
}

export const login = async (loginData:any) => {
    const response = await axiosInstance.post("/auth/login",loginData)
    console.log(response.data)
    return response.data
}

export const logout = async () => {
    const response = await axiosInstance.post("/auth/logout")
    console.log(response.data)
    if(response.data.status == 200){
        window.location.href = "/login"
    }
    return response.data
}

export const getUserFriends = async () => {
    const response = await axiosInstance.get("/api/users/friends")
    console.log("Response data from friends : " ,response.data)
    return response?.data?.data?.friends
}

export const getRecommendedUsers = async () => {
    const response = await axiosInstance.get("/api/users")
    console.log("Response data from users : " ,response.data)
    console.log("response?.data?.users : " ,response?.data?.data?.users)
    return response?.data?.data?.users
}

export const getOutgoingRequests = async () => {
    const response = await axiosInstance.get("/api/users/outgoing-requests")
    console.log(response.data)
    return response.data
}

export const sendFriendRequest = async (userId:string) => {
    const response = await axiosInstance.post(`/api/users/friend-request/${userId}`)
    console.log(response.data)
    return response.data
}

export const getFriendRequests = async () => {
    const response = await axiosInstance.get("/api/users/friend-requests")
    console.log(response.data)
    return response.data
}

export const acceptFriendRequest = async (requestId:string) => {
    const response = await axiosInstance.put(`/api/users/friend-request/${requestId}/accept`)
    console.log(response.data)
    return response.data
}

export const getStreamToken = async () => {
    const response = await axiosInstance.get("/api/chats/stream-token")
    console.log(response.data)
    return response.data
}