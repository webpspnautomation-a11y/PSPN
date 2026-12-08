import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./Global/Navbar";
import Footer from "./Global/Footer";
import ScrollToTop from "./Global/ScrollToTop";
import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";
import Career from "./Pages/Career";
import About from "./Pages/About";
import PIDControllerSPProgrammer from "./Pages/Products/PIDControllerSPProgrammer";
import Contact from "./Pages/Contact";
import MultiLoop from "./Pages/Products/MultiLoop";
import IndicatorsAndAlarmUnit from "./Pages/Products/IndicatorsAndAlarmUnit";
import RecorderController from "./Pages/Products/RecorderController";
import PaperlessGraphicRecorders from "./Pages/Products/PaperlessGraphicRecorders";
import HeaterPowerController from "./Pages/Products/HeaterPowerController";
import SolidStateRelay from "./Pages/Products/SolidStateRelay";
import MachineControlAutomation from "./Pages/Products/MachineControlAutomation";
import Heaters from "./Pages/Products/Heaters";
import Probes from "./Pages/Products/Probes";
import IOSignalConditioning from "./Pages/Products/IOSignalConditioning";
import Sensors from "./Pages/Products/Sensors";
import Softwares from "./Pages/Products/Softwares";
import FlowMeterTransmitter from "./Pages/Products/FlowMeterTransmitter";

// Layout component that wraps common elements
const Layout = () => {
  return (
    <div className="App">
      <Navbar />
      <ScrollToTop />
      {/* This is where the page content will be rendered */}
      <Outlet />

      <Footer />
    </div>
  );
};

// Main App component
const App = () => {
  return <RouterProvider router={router} />;
};

const router = createBrowserRouter([
  // Route for all pages that SHOULD have a Navbar and Footer
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // Default route for "/"
        element: <Home />,
      },
      {
        path: "about-us",
        element: <About />,
      },
      {
        path: "pid-process-controller",
        element: <PIDControllerSPProgrammer />,
      },
      {
        path: "multi-loop-process-profile-controllers",
        element: <MultiLoop />,
      },
      {
        path: "indicators-alarm-unit",
        element: <IndicatorsAndAlarmUnit />,
      },
      {
        path: "recorder-controller",
        element: <RecorderController />,
      },
      {
        path: "paperless-graphic-recorders-data-acquisition-device",
        element: <PaperlessGraphicRecorders />,
      },
      {
        path: "heater-power-controller-thyristor-controller",
        element: <HeaterPowerController />,
      },
      {
        path: "solid-state-relay-power-switch",
        element: <SolidStateRelay />,
      },
      {
        path: "machine-control",
        element: <MachineControlAutomation />,
      },
      {
        path: "heaters",
        element: <Heaters />,
      },
      {
        path: "io-signal-conditioning",
        element: <IOSignalConditioning />,
      },
      {
        path: "probes",
        element: <Probes />,
      },
      {
        path: "sensors",
        element: <Sensors />,
      },
      {
        path: "softwares",
        element: <Softwares />,
      },
      {
        path: "flow-meter-transmitter",
        element: <FlowMeterTransmitter />,
      },

      {
        path: "careers",
        element: <Career />,
      },
      {
        path: "contact-us",
        element: <Contact />,
      },
      {
        path: "gallery",
        element: <Gallery />,
      },
      // {
      //   path: "*",
      //   element: <NotFound />,
      // },
    ],
  },
  // Separate, top-level route for the Admin page WITHOUT the Layout
  // {
  //   path: "register",
  //   element: <Register />,
  // },
]);

createRoot(document.getElementById("root")!).render(<App />);
