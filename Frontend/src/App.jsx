import FormLog from "../components/FormLog";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormLog />} />
        <Route path="/FormLog" element={<FormLog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
