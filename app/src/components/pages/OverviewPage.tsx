// import styles from "../pages.module.css";
import page_styles from "./overviewpage.module.css";

import PCStatus from "../widgets/PCStatus";
import Card from "../shared/Card";
import { ServerList } from "../widgets/ServerList";
import { ActivityLog } from "../widgets/ActivityLog";
import JobsHistory from "../widgets/JobsHistory";
import newServer from "../../api/newServer";

export default function OverviewPage({}: {}) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1>Overview</h1>
          <span>Your servers at a glance</span>
        </div>
        <button className={page_styles["btn-addServer"]} onClick={newServer}>
          + Add Server
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Card>
          <PCStatus />
        </Card>
        <h2>Top Active Servers (2)</h2>
        <ServerList limit={2} />
      </div>
      <h2> Recent Activity</h2>
      <Card>
        <ActivityLog limit={3} />
      </Card>
      <h2> Jobs</h2>
      <Card>
        <JobsHistory limit={2} activeOnly={true} />
      </Card>
    </section>
  );
}
