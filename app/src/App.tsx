import "./App.css";
import layout from "./layout.module.css";
import MenuBar from "./components/Menubar";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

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
    </div>
  );
}

export default App;
