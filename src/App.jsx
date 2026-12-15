import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import ProtectRoute from "./components/auth/ProtectRoute";
import { LayoutLoader } from "./components/layout/Loaders";
import axios from "axios";
import { server } from "./constants/config";
import { useDispatch, useSelector } from "react-redux";
import { userExists, userNotExists } from "./redux/reducers/auth";
import toast, { Toaster } from "react-hot-toast";
import { getSocket, SocketProvider } from "./socket";
import Settings from './pages/Settings';
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Chat = lazy(() => import("./pages/Chat"));
const TicTacToePage = lazy(() => import("./pages/TicTacToePage"));
const MemoryGamePage = lazy(() => import("./pages/MemoryGamePage"));
const Groups = lazy(() => import("./pages/Groups"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const ChatManagement = lazy(() => import("./pages/admin/ChatManagement"));
const MessagesManagement = lazy(() =>
  import("./pages/admin/MessageManagement")
);

const AccountBanWatcher = ({ children }) => {
  const socket = getSocket()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    const handleBanned = ({ bannedUntil } = {}) => {
      dispatch(userNotExists())
      toast.error(bannedUntil ? `This account is suspended until ${new Date(bannedUntil).toLocaleString()}.` : "This account has been suspended for one week.")
      navigate("/login", { replace: true })
    }
    socket.on("account:banned", handleBanned)
    return () => socket.off("account:banned", handleBanned)
  }, [dispatch, navigate, socket])

  return children
}

const App = () => {
  const { user, loader } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get(`${server}/api/v1/user/me`, { withCredentials: true })
      .then(({ data }) => dispatch(userExists(data.user)))
      .catch((err) => dispatch(userNotExists()));
  }, [dispatch]);

  return loader ? (
    <LayoutLoader />
  ) : (
    <BrowserRouter>
      <Suspense fallback={<LayoutLoader />}>
        <Routes>
          <Route
            element={
              <SocketProvider>
                <AccountBanWatcher>
                  <ProtectRoute user={user} />
                </AccountBanWatcher>
              </SocketProvider>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/chat/:chatId" element={<Chat />} />
            <Route path="/chat/:chatId/tic-tac-toe" element={<TicTacToePage />} />
            <Route path="/chat/:chatId/memory-game" element={<MemoryGamePage />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/settings" element={<Settings />} /> {/* Add this route */}
          </Route>

          <Route
            path="/login"
            element={
              <ProtectRoute user={!user} redirect="/">
                <Login />
              </ProtectRoute>
            }
          />

          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/chats" element={<ChatManagement />} />
          <Route path="/admin/messages" element={<MessagesManagement />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Toaster position="bottom-center" />
    </BrowserRouter>
  );
};

export default App;
