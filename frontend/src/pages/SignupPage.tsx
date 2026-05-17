import React, {useState} from 'react';
import {LanguagesIcon} from "lucide-react";
import {Link} from "react-router";
import {AxiosError} from "axios";
import useSignUp from "../tanstack-hooks/useSignUp.tsx";

const SignupPage : React.FunctionComponent = () => {

    const [signUpData , setSignUpData] = useState({
        fullName : "",
        email : "",
        password : ""
    })

    const {signUpMutation, isPending, error} = useSignUp()

    const handleSignUp = (e:any) =>{
        e.preventDefault()
        signUpMutation(signUpData)
    }

    return (
        <div data-theme={"forest"} className={"h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"}>
            <div className="border border-pink-500/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
                <div className={"w-full lg:w-1/2 p-4 sm:p-8 flex flex-col"}>

                    <div className={"mb-4 flex items-center gap-2 justify-start"}>
                        <LanguagesIcon className={"size-9 text-blue-700"}/>
                        <span className={"text-3xl font-bold font-sans bg-clip-text text-transparent bg-linear-to-r from-rose-500 to-blue-900 tracking-wider"}>
                            BlindChat
                        </span>
                    </div>

                    {
                        error && <div className={"bg-rose-800 text-mauve-300 mb-4 p-4 rounded-4xl text-center"}>
                            <span>{((error as AxiosError)?.response?.data as any)?.message || "An error occurred"}</span>
                        </div>
                    }

                    <div className={"w-full"}>
                        <form onSubmit={handleSignUp}>
                            <div className={"space-y-4"}>
                                <div className={"flex flex-col gap-2 text-center"}>
                                    <h2 className={"text-xl font-semibold"}>
                                        Create Account
                                    </h2>
                                    <p className={"text-sm opacity-70"}>
                                        BlindChat is a comprehensive language learning platform
                                    </p>
                                </div>

                                <div className={"space-y-3"}>
                                    <div className={"form-control w-full flex flex-col items-start gap-2"}>
                                        <label className={"label"}>
                                            <span className={"label-text"}>
                                                Full Name
                                            </span>
                                        </label>

                                        <input
                                            type={"text"}
                                            placeholder={"Enter your full name"}
                                            className={"input input-bordered w-full"}
                                            value={signUpData.fullName}
                                            onChange={(e) => setSignUpData({...signUpData, fullName : e.target.value})}
                                            required={true}
                                        />
                                    </div>

                                    <div className={"form-control w-full flex flex-col items-start gap-2"}>
                                        <label className={"label"}>
                                            <span className={"label-text"}>
                                                Email
                                            </span>
                                        </label>

                                        <input
                                            type={"text"}
                                            placeholder={"Enter your email"}
                                            className={"input input-bordered w-full"}
                                            value={signUpData.email}
                                            onChange={(e) => setSignUpData({...signUpData, email : e.target.value})}
                                            required={true}
                                        />
                                    </div>

                                    <div className={"form-control w-full flex flex-col items-start gap-2"}>
                                        <label className={"label"}>
                                            <span className={"label-text"}>
                                                Password
                                            </span>
                                        </label>

                                        <input
                                            type={"password"}
                                            placeholder={"Enter your password"}
                                            className={"input input-bordered w-full"}
                                            value={signUpData.password}
                                            onChange={(e) => setSignUpData({...signUpData, password : e.target.value})}
                                            required={true}
                                        />
                                    </div>

                                    <div className="form-control">
                                        <label className="label cursor-pointer justify-start gap-2">
                                            <input type="checkbox" className="checkbox checkbox-sm" required />
                                            <span className="text-xs leading-tight">
                        I agree to the{" "}
                                                <span className="text-blue-400 hover:underline">terms of service</span> and{" "}
                                                <span className="text-blue-400 hover:underline">privacy policy</span>
                      </span>
                                        </label>
                                    </div>

                                </div>
                                <button className={"btn btn-primary border-none w-full bg-lime-900 text-white hover:bg-pink-700 cursor-pointer hover:text-white transition-all"} type={"submit"}>
                                    {
                                        isPending ? (
                                            <>
                                                <span className={"loading loading-spinner loading-xs"}></span>
                                                Loading ...
                                            </>
                                        ) : ("Sign Up and Create Account")
                                    }
                                </button>
                                <div className="text-center mt-4">
                                    <p className="text-sm">
                                        Already have an account?{" "}
                                        <Link to="/login" className="text-blue-400 hover:underline">
                                            Sign in
                                        </Link>
                                    </p>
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

export default SignupPage;