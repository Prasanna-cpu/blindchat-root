import React, {useState} from 'react';
import useAuthUser from "../tanstack-hooks/useAuthUser.tsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {completeOnboarding} from "../api-hooks/api.ts";
import toast from "react-hot-toast";
import {CameraIcon, LoaderIcon, MapPinIcon, ShipWheelIcon, ShuffleIcon} from "lucide-react";
import {LANGUAGES} from "../constants/constants.ts";
import {AxiosError} from "axios";

const OnboardingPage: React.FunctionComponent = () => {

    const {authUser} = useAuthUser()
    const queryClient = useQueryClient()

    const [formState, setFormState] = useState({
        fullName : authUser?.fullName || "",
        bio : authUser?.bio || "",
        profilePic : authUser?.profilePic || "",
        nativeLanguage : authUser?.nativeLanguage || "",
        learningLanguage : authUser?.learningLanguage|| "",
        location : authUser?.location || "",
    })

    const {mutate : onboardingMutation, isPending} = useMutation({
        mutationFn : completeOnboarding,
        onSuccess : () => {
            toast.success("Onboarding Complete")
            queryClient.invalidateQueries({
                queryKey: ["authUser"]
            }).then(r =>console.log(r))
        },
        onError: (error) => {
            toast.error("Failed to complete onboarding : " + ((error as AxiosError)?.response?.data as any)?.message || "An error occurred")
        }
    })

    const handleSubmit = (e : any) => {
        e.preventDefault()
        onboardingMutation(formState)
    }

    const handleRandomAvatar = () => {
        const idx = Math.floor(Math.random() * 100) + 1; // 1-100 included
        const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;
        console.log("Generated Random Avatar URL: ", randomAvatar);
        setFormState({ ...formState, profilePic: randomAvatar });
        toast.success("Random profile picture generated!");
    }

    return (
        <div data-theme={"forest"} className={"min-h-screen bg-base-100 flex items-center justify-center p-4"}>
            <div className={"card bg-base-200 w-full max-w-3xl shadow-xl"}>
                <div className={"card-body p-6 sm:p-8"}>
                    <h1 className="text-xl sm:text-3xl font-bold bg-linear-to-r text-center from-blue-700 to-pink-700 bg-clip-text text-transparent">
                        Complete Your Profile
                    </h1>

                    <form onSubmit={handleSubmit} className={"space-y-6"}>
                        <div className={"flex flex-col items-center justify-center space-y-4"}>
                            <div className={"size-32 rounded-full bg-gray-400 overflow-hidden"}>
                                {
                                    formState.profilePic ? (
                                        <img
                                            src={formState.profilePic}
                                            alt={formState.fullName}
                                            className={"w-full h-full object-cover"}
                                        />
                                    ) : (
                                        <div className={"flex items-center h-full justify-center"}>
                                            <CameraIcon
                                                className={"size-12 text-base-content opacity-45"}
                                            />
                                        </div>
                                    )
                                }


                            </div>
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={handleRandomAvatar} className="btn border-none text-transparent bg-purple-800 text-white">
                                    <ShuffleIcon className="size-4 mr-2" />
                                    Generate Random Avatar
                                </button>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label mb-2">
                                <span className="label-text">Full Name</span>
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={formState.fullName}
                                onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                                className="input input-bordered w-full"
                                placeholder="Your full name"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label mb-2">
                                <span className="label-text">Bio</span>
                            </label>
                            <textarea
                                name="bio"
                                value={formState.bio}
                                onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                                className="mt-2 textarea textarea-bordered w-full"
                                placeholder="Tell about Yourself"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* NATIVE LANGUAGE */}
                            <div className="form-control">
                                <label className="label mb-2">
                                    <span className="label-text">Native Language</span>
                                </label>
                                <select
                                    name="nativeLanguage"
                                    value={formState.nativeLanguage}
                                    onChange={(e) => setFormState({ ...formState, nativeLanguage: e.target.value })}
                                    className="select select-bordered w-full"
                                >
                                    <option value="">Select your native language</option>
                                    {LANGUAGES.map((lang) => (
                                        <option key={`native-${lang}`} value={lang.toLowerCase()}>
                                            {lang}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* LEARNING LANGUAGE */}
                            <div className="form-control">
                                <label className="label mb-2">
                                    <span className="label-text">Learning Language</span>
                                </label>
                                <select
                                    name="learningLanguage"
                                    value={formState.learningLanguage}
                                    onChange={(e) => setFormState({ ...formState, learningLanguage: e.target.value })}
                                    className="select select-bordered w-full"
                                >
                                    <option value="">Select language you're learning</option>
                                    {LANGUAGES.map((lang) => (
                                        <option key={`learning-${lang}`} value={lang.toLowerCase()}>
                                            {lang}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label mb-2">
                                <span className="label-text">Location</span>
                            </label>
                            <div className="relative">
                                <MapPinIcon className="absolute top-1/2 transform -translate-y-1/2 left-3 size-5 text-base-content opacity-70" />
                                <input
                                    type="text"
                                    name="location"
                                    value={formState.location}
                                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                                    className="input input-bordered w-full pl-10"
                                    placeholder="City, Country"
                                />
                            </div>
                        </div>

                        {/* SUBMIT BUTTON */}

                        <button className="btn bg-linear-to-br from-purple-800 to-pink-700 w-full" disabled={isPending} type="submit">
                            {!isPending ? (
                                <>
                                    <ShipWheelIcon className="size-5 mr-2" />
                                    Complete Onboarding
                                </>
                            ) : (
                                <>
                                    <LoaderIcon className="animate-spin size-5 mr-2" />
                                    Onboarding...
                                </>
                            )}
                        </button>
                    </form>
                </div>

            </div>

        </div>
    );
};

export default OnboardingPage;