import React from 'react';
import {Navigate, Route, Routes} from "react-router";
import HomePage from "./pages/HomePage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import SignupPage from "./pages/SignupPage.tsx";
import OnboardingPage from "./pages/OnboardingPage.tsx";
import CallPage from "./pages/CallPage.tsx";
import ChatPage from "./pages/ChatPage.tsx";
import NotificationsPage from "./pages/NotificationsPage.tsx";
import {Toaster} from "react-hot-toast";
import PageLoader from "./components/PageLoader.tsx";
import useAuthUser from "./tanstack-hooks/useAuthUser.tsx";
import Layout from "./components/Layout.tsx";
import {useThemeStore} from "./store/useThemeStore.ts";

const App : React.FunctionComponent = ()  => {

    const {isLoading, authUser} = useAuthUser()
    const {theme} = useThemeStore()

    console.log(theme)

    const isAuthenticated = Boolean(authUser)
    const isOnboarded = authUser?.isOnboarded

    console.log(isOnboarded)

    if(isLoading) {
        return <PageLoader/>
    }

    return (
        <div data-theme={theme} className={"h-screen"}>
            {/*<button onClick={() => setTheme("night")}>Set to theme night</button>*/}
            {/*<button onClick={() => toast.success("Hello World")}>Click for Toast</button>*/}
            <Routes>
                <Route
                    path="/"
                    element={isAuthenticated && isOnboarded ? (
                        <Layout>
                            <HomePage/>
                        </Layout>
                    ): <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />}
                />
                <Route path="/login" element={!isAuthenticated ? <LoginPage/> : <Navigate to = {isOnboarded ? "/" : "/onboarding"}/>}/>
                <Route path="/signup" element={!isAuthenticated ? <SignupPage/> : <Navigate to={isOnboarded ? "/" : "/onboarding"}/>}/>
                <Route path="/onboarding" element={isAuthenticated ? (!isOnboarded ? <OnboardingPage/> : <Navigate to="/" />) : <Navigate to="/login" />}/>
                <Route 
                    path="/chat/:id"
                    element={
                    isAuthenticated && isOnboarded ? 
                        (
                            <Layout showSidebar = {false}>
                                <ChatPage/>
                            </Layout>
                        ): (
                            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
                        ) 
                    }
                />
                <Route path="/call/:id" element={
                    isAuthenticated && isOnboarded ? (
                        <Layout showSidebar = {false}>
                            <CallPage/>
                        </Layout>
                    ) : (
                        <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
                    )
                }/>
                <Route
                    path="/notifications"
                    element={
                    isAuthenticated && isOnboarded ? (
                        <Layout showSidebar = {true}>
                            <NotificationsPage/>
                        </Layout>
                        ):(
                            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
                    )}
                />
            </Routes>
            <Toaster/>
        </div>
    );
};

export default App;