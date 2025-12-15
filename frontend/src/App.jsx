import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Tour from "./pages/Tour";
import Login from "./pages/Login";
import TourDetails from "./pages/TourDetails";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <ToastContainer theme="dark" position="bottom-right" autoClose={1000} />
      <Navbar />
      <ScrollToTop />

      {/* Routes */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<Tour />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tours/:id" element={<TourDetails />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
