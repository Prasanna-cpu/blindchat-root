import React, {useEffect, useState} from 'react';
import {useParams} from "react-router";
import useAuthUser from "../tanstack-hooks/useAuthUser.tsx";
import {useQuery} from "@tanstack/react-query";
import {getStreamToken} from "../api-hooks/api.ts";
import {Channel, ChannelHeader, Chat, MessageInput, MessageList, Thread, Window} from "stream-chat-react"
import {StreamChat} from "stream-chat";
import toast from "react-hot-toast";
import ChatLoader from "../components/ChatLoader.tsx";
import CallButton from "../components/CallButton.tsx";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY

const ChatPage: React.FunctionComponent = () => {

    const {id : targetUserId} = useParams();

    const [chatClient, setChatClient] = useState<StreamChat | null>(null)
    const [channel, setChannel] = useState<any | null>(null)
    const [loading, setLoading] = useState(true)

    const {authUser} = useAuthUser()

    const {data : tokenData} = useQuery({
        queryKey : ["streamToken"],
        queryFn : getStreamToken,
        enabled : !!authUser
    })

    console.log(tokenData?.data?.stream_token)

    useEffect(() => {
        const initChat = async () => {
            if (!tokenData?.data?.stream_token || !authUser){
                return
            }

            try{
                console.log("Initializing Stream Chat")
                const client = StreamChat.getInstance(STREAM_API_KEY)

                await client.connectUser({
                    id : authUser._id,
                    name : authUser.fullName,
                    image : authUser.profilePic
                }, tokenData?.data?.stream_token)

                const channelId = [authUser._id, targetUserId].sort().join("-")

                const currentChannel = client.channel("messaging", channelId, {
                    members : [authUser._id, targetUserId]
                })

                await currentChannel.watch()

                setChatClient(client)
                setChannel(currentChannel)

            }
            catch (e){
                console.error("Error initializing chat:", e);
                toast.error("Could not connect to chat. Please try again.");
            }
            finally {
                setLoading(false)
            }
        }

        initChat().then(r => console.log(r))
    }, [tokenData, authUser, targetUserId]);

    const handleVideoCall = () => {
        if (channel) {
            const callUrl = `${window.location.origin}/call/${channel.id}`;

            channel.sendMessage({
                text: `I've started a video call. Join me here: ${callUrl}`,
            });

            toast.success("Video call link sent successfully!");
        }
    }

    if (loading || !channel || !chatClient){
        return <ChatLoader/>
    }


    return (
        <div className={"h-[93vh]"}>
            <Chat client={chatClient}>
                <Channel channel={channel}>
                    <div className={"w-full relative"}>
                        <CallButton handleVideoCall = {handleVideoCall}/>
                        <Window>
                            <ChannelHeader/>
                            <MessageList/>
                            <MessageInput focus/>
                        </Window>
                    </div>
                    <Thread/>
                </Channel>
            </Chat>
        </div>
    );
};

export default ChatPage;