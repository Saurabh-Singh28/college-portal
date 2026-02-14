import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import PublicHome from './pages/PublicHome'
import StudentDashboard from './pages/StudentDashboard'
import FacultyDashboard from './pages/FacultyDashboard'
import AdminPanel from './pages/AdminPanel'
import Login from './pages/Login'
import Register from './pages/Register'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){
  return (
    <AuthProvider>
      <div className="max-w-6xl mx-auto p-4">
        <nav className="flex gap-4 mb-6">
          <Link to="/">Home</Link>
          <Link to="/student">Student</Link>
          <Link to="/faculty">Faculty</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <Routes>
          <Route path="/" element={<PublicHome/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard/></ProtectedRoute>} />
          <Route path="/faculty" element={<ProtectedRoute role="faculty"><FacultyDashboard/></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPanel/></ProtectedRoute>} />
        </Routes>
      </div>
    </AuthProvider>
  )
}
