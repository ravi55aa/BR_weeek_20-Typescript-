import { Routes, Route } from "react-router-dom";
import './App.css'

import { ProtectedRoute,ProtectedRouteUser,ProtectedRouteAdmin,ProtectedRouteAdminLogin } from "./Components/ProtectedRoutes";

import LoginForm from "./Pages/User/Login";
import HomePage from "./Pages/User/Homepage";
import ProfilePage from "./Pages/User/Profile";
import RegisterForm from "./Pages/User/Register";

import AdminLoginForm from "./Pages/Admin/Login.page";
import AdminDashboard from "./Pages/Admin/Admin.Dashboard.Page";



function App() {

  return (
    <Routes>

      <Route element={<ProtectedRouteUser/>}>
        <Route path="/" element={<RegisterForm/>} />
        <Route path="/login"  element={ <LoginForm/>} />
      </Route>

      <Route element={<ProtectedRoute/>}>
        <Route path="/home" element={ <HomePage/>}  />
        <Route path="/profile" element={ <ProfilePage/>} />
      </Route>

    <Route element={<ProtectedRouteAdminLogin/>}>
      <Route path="/adminLogin"  element={<AdminLoginForm/>} />
    </Route>
    <Route element={<ProtectedRouteAdmin/>}>
          <Route path="/admin/dashboard" element={<AdminDashboard/>} />
    </Route>

    </Routes>
  )
}

export default App
