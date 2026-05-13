import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import StarRating from "./components/StarRating/StarRating";
import ModalTest from "./components/ModalPopupSystem/ModalTest"; // 1. Import file test vào
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          
          <Route index element={
            <div className="welcome-msg">
              <h2>Chào mừng bạn đến với Dashboard dự án!</h2>
              <p>Bài Tập</p>
            </div>
          } />

          <Route path="star-rating" element={
            <div className="exercise-container">
              <h1>Bài 1: Star Rating Component</h1>
              <StarRating noOfStars={5} />
            </div>
          } />

          {/* 2. Sửa lại Route của Bài 2 */}
          <Route path="modal-popup" element={<ModalTest />} /> 
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;