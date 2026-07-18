import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";


import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";

import LogInteraction from "../pages/LogInteraction";

import Login from "../pages/Login";

import HCPProfile from "../pages/HCPProfile";




// Protected Route

function ProtectedRoute({ children }) {


    const token = localStorage.getItem("token");


    if (!token) {

        return (

            <Navigate

                to="/login"

                replace

            />

        );

    }


    return children;

}






export default function AppRoutes() {


    return (

        <Routes>



            {/* PUBLIC LOGIN */}

            <Route

                path="/login"

                element={<Login />}

            />






            {/* PRIVATE ROUTES */}

            <Route

                element={

                    <ProtectedRoute>

                        <Layout />

                    </ProtectedRoute>

                }

            >


                <Route

                    path="/"

                    element={<Dashboard />}

                />



                <Route

                    path="/log-interaction"

                    element={<LogInteraction />}

                />



                <Route

                    path="/hcp/:name"

                    element={<HCPProfile />}

                />


            </Route>







            {/* FALLBACK */}

            <Route

                path="*"

                element={

                    <Navigate

                        to="/"

                        replace

                    />

                }

            />



        </Routes>

    );

}