import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentHome from './pages/StudentHome';
import StudentProfile from './pages/StudentProfile';
import InterviewerHome from './pages/InterviewerHome';
import AdminHome from './pages/AdminHome';
import PlacementStatus from './pages/PlacementStatus';
import Messages from './pages/Messages';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/placement-status" element={<PlacementStatus />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Student Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Student']} />}>
          <Route path="/student/home" element={<StudentHome />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/messages" element={<Messages />} />
        </Route>

        {/* Interviewer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Interviewer']} />}>
          <Route path="/interviewer/home" element={<InterviewerHome />} />
          <Route path="/interviewer/messages" element={<Messages />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
          <Route path="/admin/home" element={<AdminHome />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
