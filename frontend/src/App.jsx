import DashBoard from "./pages/DashBoard"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import { Route, Routes } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import CreateProposal from "./pages/CreateProposals"
import MyProposals from "./pages/MyProposals"
import ReceivedProposals from "./pages/ReceivedProposals"
function App() {

  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Signup/>}/>
      <Route path="/dashboard" element={<ProtectedRoute><DashBoard/></ProtectedRoute>} />
      <Route path="/proposals/new" element={<ProtectedRoute><CreateProposal/></ProtectedRoute>} />
      <Route path="/proposals/sent" element={<ProtectedRoute><MyProposals /></ProtectedRoute>} />
      <Route path="/proposals/received" element={<ProtectedRoute><ReceivedProposals /></ProtectedRoute>} />

    </Routes>
  )
}

export default App
