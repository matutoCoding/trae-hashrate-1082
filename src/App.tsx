import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import SoybeanCooking from "./pages/SoybeanCooking";
import QuMaking from "./pages/QuMaking";
import Fermentation from "./pages/Fermentation";
import SunExposure from "./pages/SunExposure";
import OilExtraction from "./pages/OilExtraction";
import Bottling from "./pages/Bottling";
import Orders from "./pages/Orders";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <SoybeanCooking />
            </Layout>
          }
        />
        <Route
          path="/soybean-cooking"
          element={
            <Layout>
              <SoybeanCooking />
            </Layout>
          }
        />
        <Route
          path="/qu-making"
          element={
            <Layout>
              <QuMaking />
            </Layout>
          }
        />
        <Route
          path="/fermentation"
          element={
            <Layout>
              <Fermentation />
            </Layout>
          }
        />
        <Route
          path="/sun-exposure"
          element={
            <Layout>
              <SunExposure />
            </Layout>
          }
        />
        <Route
          path="/oil-extraction"
          element={
            <Layout>
              <OilExtraction />
            </Layout>
          }
        />
        <Route
          path="/bottling"
          element={
            <Layout>
              <Bottling />
            </Layout>
          }
        />
        <Route
          path="/orders"
          element={
            <Layout>
              <Orders />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}
