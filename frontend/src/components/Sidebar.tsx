import React from 'react';
import useAuthUser from "../tanstack-hooks/useAuthUser.tsx";
import {Link, useLocation} from "react-router";
import {BellIcon, HomeIcon, LanguagesIcon} from "lucide-react";

const Sidebar: React.FunctionComponent = () => {

    const {authUser} = useAuthUser()
    const location = useLocation()
    const currentPath = location.pathname

    return (
        <aside className={"w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky"}>
            <div className={"p-5 border-b border-base-300"}>
                <LanguagesIcon className={"size-9 text-blue-700"}/>
                <span className={"text-3xl font-bold font-sans bg-clip-text text-transparent bg-linear-to-r from-rose-500 to-blue-900 tracking-wider"}>
                            BlindChat
                </span>
            </div>

            <nav className={"flex-1 p-4 space-y-1"}>
                <Link
                    to="/"
                    className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
                        currentPath === "/" ? "bg-pink-800 text-white" : ""
                    }`}
                >
                    <HomeIcon className="size-5 text-base-content opacity-70" />
                    <span>Home</span>
                </Link>

                {/*<Link*/}
                {/*    to="/chat"*/}
                {/*    className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case hover:bg-zinc-800 hover:text-white ${*/}
                {/*        currentPath === "/friends" ? "bg-pink-800 text-white" : ""*/}
                {/*    }`}*/}
                {/*>*/}
                {/*    <UsersIcon className="size-5 text-base-content opacity-70" />*/}
                {/*    <span>Friends</span>*/}
                {/*</Link>*/}

                <Link
                    to="/notifications"
                    className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case hover:bg-zinc-800 hover:text-white ${
                        currentPath === "/notifications" ? "bg-pink-800 text-white" : ""
                    }`}
                >
                    <BellIcon className="size-5 text-base-content opacity-70 hover:bg-zinc-800 hover:text-white" />
                    <span>Notifications</span>
                </Link>
            </nav>

            <div className="p-4 border-t border-base-300 mt-auto">
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="w-10 rounded-full">
                            <img src={authUser?.profilePic} alt="User Avatar" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <p className="font-semibold text-sm">{authUser?.fullName}</p>
                        <p className="text-xs text-success flex items-center gap-1">
                            <span className="size-2 rounded-full bg-success inline-block" />
                            Online
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;