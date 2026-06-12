import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function ClienteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="p-4 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default ClienteLayout;