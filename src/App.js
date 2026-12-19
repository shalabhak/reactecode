// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import Layout from "./pages/Layout";
import ViewEmployee from "./pages/ViewEmployees";
import EditEmployee from "./pages/EditEmployee";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* 🔥 Layout Routes */}
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="add-employee" element={<AddEmployee />} />
          <Route path="view-employee/:id" element={<ViewEmployee />} />
          <Route path="edit-employee/:id" element={<EditEmployee />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;