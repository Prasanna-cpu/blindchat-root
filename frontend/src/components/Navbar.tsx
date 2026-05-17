import React from 'react';
import useAuthUser from "../tanstack-hooks/useAuthUser.tsx";
import {Link, useLocation} from "react-router";
import {BellIcon, LanguagesIcon, LogOutIcon} from "lucide-react";
import ThemeSelector from "./ThemeSelector.tsx";
import useLogOut from "../tanstack-hooks/useLogOut.tsx";

const Navbar: React.FunctionComponent = () => {

    const {authUser} = useAuthUser()
    const location = useLocation()
    const isChatPage = location.pathname?.startsWith("/chat")

    const {logoutMutation, isPending} = useLogOut()

    return (
        <nav className={"bg-base-200 border-b border-base-300 sticky top-0 z-50 h-16 flex items-center"}>
            <div className={"container mx-auto px-4 sm:px-6 lg:px-8"}>
                <div className={"flex items-center justify-end w-full"}>
                    {
                        isChatPage && (
                            <div className="pl-5">
                                <Link to="/" className="flex items-center gap-2.5">
                                    <LanguagesIcon className="size-9 text-blue-700" />
                                    <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-linear-to-r  from-rose-500 to-blue-900 tracking-wider">
                                        BlindChat
                                    </span>
                                </Link>
                            </div>
                        )
                    }

                    <div className="flex items-center gap-3 sm:gap-4 ml-auto">
                        <Link to={"/notifications"}>
                            <button className="btn btn-ghost btn-circle">
                                <BellIcon className="h-6 w-6 text-base-content opacity-70" />
                            </button>
                        </Link>
                    </div>

                    <ThemeSelector/>

                    <div className={"avatar"}>
                        <div className={"w-9 rounded-full"}>
                            <img
                                src={authUser?.profilePic}
                                alt="User Avatar"
                                rel={"noreferrer"}
                            />
                        </div>
                    </div>

                    <button className={"btn btn-ghost btn-circle"} onClick={() => logoutMutation()} disabled={isPending}>
                        <LogOutIcon className="h-6 w-6 text-base-content opacity-70" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;