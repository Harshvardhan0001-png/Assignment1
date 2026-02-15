import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Board from "./pages/Board";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/board"
        element={user ? <Board /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;
