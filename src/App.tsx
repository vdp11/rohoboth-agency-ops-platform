import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import JobBoard from './pages/JobBoard';
import JobDetails from './pages/JobDetails';
import Applications from './pages/Applications';
import PostJob from './pages/PostJob';
import Pipeline from './pages/Pipeline';
import Applicants from './pages/Applicants';
import Rota from './pages/Rota';
import Invoices from './pages/Invoices';
import Policies from './pages/Policies';
import TalentPool from './pages/TalentPool';
import Interviews from './pages/Interviews';
import ApplicantProfile from './pages/ApplicantProfile';
import Timesheets from './pages/Timesheets';

function App() {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <AuthProvider>
                    <Routes>
                        <Route path="/login" element={<Login />} />

                        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/jobs" element={<JobBoard />} />
                            <Route path="/jobs/:id" element={<JobDetails />} />
                            <Route path="/jobs/new" element={<PostJob />} />
                            <Route path="/applications" element={<Applications />} />
                            <Route path="/pipeline" element={<Pipeline />} />
                            <Route path="/applicants" element={<Applicants />} />
                            <Route path="/applicant/:id" element={<ApplicantProfile />} />
                            <Route path="/rota" element={<Rota />} />
                            <Route path="/invoices" element={<Invoices />} />
                            <Route path="/policies" element={<Policies />} />
                            <Route path="/talent" element={<TalentPool />} />
                            <Route path="/interviews" element={<Interviews />} />
                            <Route path="/timesheets" element={<Timesheets />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </AuthProvider>
            </ThemeProvider>
        </BrowserRouter>
    );
}

export default App;