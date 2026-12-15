import Card from "../shared/Card";
import Jobs from "../widgets/Jobs";
import JobsHistory from "../widgets/JobsHistory";

import styles from "./jobspage.module.css";

export default function JobsPage() {
  return (
    <>
      <div className={styles.header}>
        <h1>Jobs</h1>
        <button className={styles["btn-addJob"]}> + Add Job</button>
      </div>
      <h2>Job Configurations</h2>
      <Card>
        <Jobs />
      </Card>
      <h2>Job History</h2>
      <Card>
        <JobsHistory />
      </Card>
    </>
  );
}
