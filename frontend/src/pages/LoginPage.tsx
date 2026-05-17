import React, {useState} from 'react';
import {AxiosError} from "axios";
import {LanguagesIcon} from "lucide-react";
import {Link} from "react-router";
import useLogin from "../tanstack-hooks/useLogin.tsx";

const LoginPage : React.FunctionComponent = () => {

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    })

    const {loginMutation, isPending, error} = useLogin()



    const handleLogin = (e : any) =>{
        e.preventDefault()
        loginMutation(loginData)
    }

    return (
        <div data-theme={"forest"} className={"h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"}>
            <div className={"border border-pink-500/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden"}>
                <div className={"w-full lg:w-1/2 p-4 sm:p-8 flex flex-col"}>
                    <div className={"mb-4 flex items-center justify-start gap-2"}>
                        <LanguagesIcon
                            className={"size-9 text-blue-700"}
                        />
                        <span className={"text-3xl font-bold font-sans bg-clip-text text-transparent bg-linear-to-r from-rose-500 to-blue-900 tracking-wider"}>
                            BlindChat
                        </span>
                    </div>

                    {
                        error && (
                            <div className={"alert alert-error mb-4"}>
                                <span>{
                                    ((error as AxiosError)?.response?.data as any).message || "An error occurred"
                                }</span>
                            </div>
                        )
                    }

                    <div className={"w-full"}>
                        <form onSubmit={handleLogin}>
                            <div className={"space-y-4"}>
                                <div>
                                    <h2 className={"text-xl font-semibold"}>
                                        Welcome back
                                    </h2>
                                    <p className={"text-sm opacity:70"}>
                                        Sign in to your account
                                    </p>
                                </div>

                                <div className={"flex flex-col gap-3"}>
                                    <div className={"form-control w-full space-y-2"}>
                                        <label className={"label mb-2"}>
                                            <span className={"label-text"}>
                                                Email
                                            </span>
                                        </label>
                                        <input
                                            type={"email"}
                                            placeholder={"Enter your email"}
                                            className={"input input-bordered w-full"}
                                            value={loginData.email}
                                            onChange={(e) => setLoginData({...loginData, email : e.target.value})}
                                            required
                                        />
                                    </div>

                                    <div className={"form-control w-full space-y-2"}>
                                        <label className={"label mb-2"}>
                                            <span className={"label-text"}>
                                                Password
                                            </span>
                                        </label>
                                        <input
                                            type={"password"}
                                            placeholder={"Enter your password"}
                                            className={"input input-bordered w-full"}
                                            value={loginData.password}
                                            onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                                            required
                                        />
                                    </div>

                                    <button className={"mt-10 btn btn-primary border-none w-full bg-lime-900 text-white hover:bg-pink-700 cursor-pointer hover:text-white transition-all"} type={"submit"}>
                                        {
                                            isPending ? (
                                                <>
                                                    <span className={"loading loading-spinner loading-xs"}></span>
                                                    Loading ...
                                                </>
                                            ) : ("Sign In")
                                        }
                                    </button>

                                    <div className="text-center mt-4">
                                        <p className="text-sm">
                                            Don't have an account?{" "}
                                            <Link to="/signup" className="text-blue-400 hover:underline">
                                                Create One
                                            </Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                </div>

                <div className="hidden lg:flex w-full lg:w-1/2 bg-fuchsia-800/10 items-center justify-center">
                    <div className="max-w-md p-8">
                        {/* Illustration */}
                        <div className="relative aspect-square max-w-sm mx-auto">
                            <img src="Halloween video call-rafiki.png" alt="Language connection illustration" className="w-full h-full" />
                        </div>

                        <div className="text-center space-y-3 mt-6">
                            <h2 className="text-xl font-semibold">Connect with language partners worldwide</h2>
                            <p className="opacity-70">
                                Practice conversations, make friends, and improve your language skills together
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;