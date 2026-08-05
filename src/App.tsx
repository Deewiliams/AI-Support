import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./clientPage/Login";
import Register from "./clientPage/Register";
import CustomerChat from "./clientPage/CustomerChat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<CustomerChat />} />
      </Routes>
    </BrowserRouter>
  );
}

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./admin/Login";
// import Register from "./admin/Register";
// import Dashboard from "./admin/Dashboard";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<Login />} />

//         <Route path="/register" element={<Register />} />

//         <Route path="/" element={<Dashboard />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
