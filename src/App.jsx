import SignUp from "./pages/Signup";
import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import { useState } from "react";

function App() {
  const [users, setusers] = useState([
    {
      username: "imran",
      password: "123",
    },
    {
      username: "acb",
      password: "1233",
    },
  ]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Login users={users} setusers={setusers} />}
          ></Route>
          <Route
            path="/signup"
            element={<SignUp users={users} setusers={setusers} />}
          ></Route>
          <Route path="/landing" element={<Landing/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
