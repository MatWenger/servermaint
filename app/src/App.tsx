import "./App.css";
import layout from "./layout.module.css";
import MenuBar from "./components/Menubar";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import Notifications from "./components/widgets/Notification";

function App() {
  return (
    <div className={layout.app}>
      <div className={layout.menu}>
        <MenuBar />
      </div>
      <section className={layout.content}>
        <Outlet />
      </section>
      <Footer />
      <Notifications />
    </div>
  );
}

export default App;
