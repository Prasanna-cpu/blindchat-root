 import React, {useEffect, useState} from 'react';
 import {useNavigate, useParams} from "react-router";
 import {useQuery} from "@tanstack/react-query";
 import {getStreamToken} from "../api-hooks/api.ts";
 import useAuthUser from "../tanstack-hooks/useAuthUser.tsx";
 import {
    StreamVideo,
    StreamVideoClient,
    StreamCall, StreamTheme, SpeakerLayout, CallControls, CallingState, useCallStateHooks,

 } from "@stream-io/video-react-sdk"

 import "@stream-io/video-react-sdk/dist/css/styles.css"
 import toast from "react-hot-toast";
 import PageLoader from "../components/PageLoader.tsx";

 const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY



const CallPage: React.FunctionComponent = () => {

    const {id : callId} = useParams()
    const [client, setClient] = useState<StreamVideoClient | null>(null)
    const [call, setCall] = useState<any>(null)
    const [isConnecting , setIsConnecting] = useState(true)

    const {authUser, isLoading} = useAuthUser()

    const {data : tokenData} = useQuery({
        queryKey : ["streamToken"],
        queryFn : getStreamToken,
        enabled : !!authUser
    })

    useEffect(() => {

        const initCall = async () => {
            if (!tokenData?.data?.stream_token || !authUser || !callId){
                return
            }

            try {
                console.log("Initializing Stream Video Client")

                const user = {
                    id : authUser._id,
                    name : authUser.fullName,
                    image : authUser.profilePic
                }

                const videoClient = new StreamVideoClient({
                    apiKey : STREAM_API_KEY,
                    user,
                    token : tokenData?.data?.stream_token
                })


                const callInstance = videoClient.call("default", callId as string)

                await callInstance.join({
                    create : true
                })

                console.log("Joined Call Successfully")

                setClient(videoClient)
                setCall(callInstance)

            }
            catch(e){
                console.log("Error joining call : ", e)
                toast.error("Could not join call. Please try again.")
            }
            finally{
                setIsConnecting(false)
            }

        }

        initCall().then(r => console.log(r))


    }, [tokenData, authUser, callId]);

    if (isLoading || isConnecting){
        return <PageLoader/>
    }

    return (
        <div className={"h-screen flex flex-col items-center justify-center"}>
            <div className={"relative"}>
                {
                    client && call ? (
                        <StreamVideo client={client}>
                            <StreamCall call = {call}>
                                <CallContent/>
                            </StreamCall>
                        </StreamVideo>
                    ) : (
                        <div className={"flex items-center justify-center h-full"}>
                            <p>
                                Could not join call. Please try again.
                            </p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

 const CallContent = () => {
     const { useCallCallingState } = useCallStateHooks();
     const callingState = useCallCallingState();

     const navigate = useNavigate();

     useEffect(() => {
         if (callingState === CallingState.LEFT) {
             navigate("/");
         }
     }, [callingState, navigate]);

     if (callingState === CallingState.LEFT) return null;

     return (
         <StreamTheme>
             <SpeakerLayout />
             <CallControls />
         </StreamTheme>
     );
 };

export default CallPage;