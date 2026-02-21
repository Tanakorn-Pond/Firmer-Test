import FormLog from "../components/FormLog";
import Login from "../components/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/FormLog" element={<FormLog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
