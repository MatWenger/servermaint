import styles from "./menubar.module.css";
import serverGlyph from "../assets/server monitor header.svg";
import { useState } from "react";
import Overview from "./menuItems/Overview";
import Servers from "./menuItems/Servers";
import Jobs from "./menuItems/Jobs";
import Backups from "./menuItems/Backups";
import Settings from "./menuItems/Settings";
import { Link } from "react-router-dom";

export default function MenuBar({}: {}) {
  let selectedMenuItem = [
    "/",
    "/servers",
    "/jobs",
    "/activities",
    "/settings",
  ].includes(window.location.pathname)
    ? window.location.pathname
    : "/";
  console.log(selectedMenuItem);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setMenuLoading(false);
    setMenuOpen(!menuOpen);
  };

  const handleMenuItemClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={styles.menuHeader}>
        <img src={serverGlyph} width={36} height={36} />
        <div className={styles.projectName}>Server Maintainer</div>
        <button className={styles.menuGlyph} onClick={handleMenuClick}>
          {/* <!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools --> */}
          <svg
            className={styles.hamburger}
            width="36px"
            height="36px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 18L20 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M4 12L20 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M4 6L20 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>
      <menu
        className={`${styles.menu} ${menuLoading ? styles.loading : ""} ${menuOpen ? styles.active : ""}`}
        inert={!menuOpen}
        onClick={handleMenuItemClick}
      >
        <div className={styles.menuList}>
          <Link to="/">
            <Overview active={selectedMenuItem === "/"} />
          </Link>
          <Link to="/servers">
            <Servers active={selectedMenuItem === "/servers"} />
          </Link>
          <Link to="/jobs">
            <Jobs active={selectedMenuItem === "/jobs"} />
          </Link>
          <Link to="/activities">
            <Backups active={selectedMenuItem === "/activities"} />
          </Link>
          <Link to="/settings">
            <Settings active={selectedMenuItem === "/settings"} />
          </Link>
        </div>
      </menu>
    </>
  );
}
