// ProtectedRoute.tsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
    element?: React.ReactElement; 
}



export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    element,
}) => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return element ? element : <Outlet />;
};

export const ProtectedRouteUser: React.FC<ProtectedRouteProps> = ({
    element,
}) => {
    const token = localStorage.getItem("token");

    if (token) {
        return <Navigate to="/home" replace />;
    }

    return element ? element : <Outlet />;
};



export const ProtectedRouteAdmin: React.FC<ProtectedRouteProps> = ({
    element,
}) => {
    const adminEmail = localStorage.getItem("adminEmail");

    if (!adminEmail) {
        return <Navigate to="/adminLogin" replace />;
    }

    return element ? element : <Outlet />;
};

export const ProtectedRouteAdminLogin:React.FC<ProtectedRouteProps> = ({element})=>{
    const adminEmail = localStorage.getItem("adminEmail");

    if (adminEmail) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return element ? element : <Outlet />;
}
