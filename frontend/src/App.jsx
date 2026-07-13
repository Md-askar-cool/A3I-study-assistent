// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import EnglishCourse from "./pages/EnglishCourse";
import Translator from "./pages/Translator";
import Friends from "./pages/Friends";
import StudyGroups from "./pages/StudyGroups";
import { logout } from "./store/userSlice";

function RequireAuth({ children }) {
  const token = useSelector((s) => s.user.token);
  return token ? children : <Navigate to="/" replace />;
}

function NavBar() {
  const user = useSelector((s) => s.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <nav className="border-b border-line bg-white/70 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/dashboard" className="font-display text-lg font-semibold text-ink flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-marigold-400" />
          A3I
        </Link>
        <div className="flex gap-5 items-center">
          <Link to="/course" className="nav-link">Course</Link>
          <Link to="/translator" className="nav-link">Translator</Link>
          <Link to="/friends" className="nav-link">Friends</Link>
          <Link to="/groups" className="nav-link">Groups</Link>
          <button
            onClick={() => { dispatch(logout()); navigate("/"); }}
            className="text-sm text-ink/50 hover:text-marigold-600 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <NavBar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={<RequireAuth><Onboarding /></RequireAuth>} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/course" element={<RequireAuth><EnglishCourse /></RequireAuth>} />
          <Route path="/translator" element={<RequireAuth><Translator /></RequireAuth>} />
          <Route path="/friends" element={<RequireAuth><Friends /></RequireAuth>} />
          <Route path="/groups" element={<RequireAuth><StudyGroups /></RequireAuth>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
