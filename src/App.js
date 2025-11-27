import Navbar from "./Components/Navbar";
import Header from "./Components/Header";
import FAQs from "./Pages/FAQs";
import { Route, Routes } from "react-router-dom";
import Footer from "./Components/Footer";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import PricePackages from "./Pages/PricePackages";
import Checkout from "./Pages/Checkout";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import Banner from "./Components/Banner";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <div className="App">
      {/* <div className="header bg-slate-950"> */}
      <Navbar />
      {/* <Banner /> */}
      {/* </div> */}
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/prices" element={<PricePackages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/Checkout" element={<Checkout />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="bottom-left"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        theme="dark"
      />
    </div>
  );
}

export default App;
