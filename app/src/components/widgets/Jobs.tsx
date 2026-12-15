import { useContext, useEffect, useState } from "react";
import { ConnectionContext } from "../../providers/ConnectionProvider";
import { bindWSEvent } from "../../utils/websocketEvent";

import { leadingZero } from "../../utils/dates";

import styles from "./jobs.module.css";

export type JobDefinition = {
  job: string;
  jobId: string;
  server: string;
  serverId: string;
  active: boolean;

  cronStamp: string;

  minute: string;
  hour: string;
  dayOfMonth: string;
  month: string;
  dayOfWeek: string;
};

function ordinal(number: number) {
  const ordinalMap: Partial<Record<number, string>> = {
    1: "st",
    2: "nd",
    3: "rd",
    21: "st",
    22: "nd",
    23: "rd",
    31: "st",
  };

  return `${number}${ordinalMap[number] ?? "th"}`;
}

function cronToTime(cronStamp: string) {
  const [minutes, hours, dayOfMonth, _month, dayOfWeek] = cronStamp.split(" ");

  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let timePeriod = "";

  if (dayOfMonth !== "*" && dayOfWeek === "*") {
    timePeriod = `Monthly on the ${ordinal(parseInt(dayOfMonth))} at {{TIME}}`;
  } else if (dayOfWeek !== "*" && dayOfMonth === "*") {
    timePeriod = `Weekly on ${daysOfWeek[parseInt(dayOfWeek)]} at {{TIME}}`;
  } else if (dayOfWeek !== "*" && dayOfMonth !== "*") {
    // cron uses OR, so this would be both the DOM and weekly on the DOW
    // probably not going to support it in the project, that's complex for a non-technical person
    timePeriod = `Monthly on the ${ordinal(parseInt(dayOfMonth))} and weekly on ${daysOfWeek[parseInt(dayOfWeek)]} at {{TIME}}`;
  } else {
    timePeriod = `Daily at {{TIME}}`;
  }

  return timePeriod.replace(
    /{{TIME}}/,
    `${leadingZero(parseInt(hours))}:${leadingZero(parseInt(minutes))}`,
  );
}

function JobListEntry({ job }: { job: JobDefinition }) {
  return (
    <div className={styles.job}>
      <div className={styles.jobName}>
        {job.job} (server: {job.server})
      </div>
      <div className={styles.jobTimeStamps}>
        <div>{cronToTime(job.cronStamp)}</div>
        <code>{job.cronStamp}</code>
      </div>
      {job.active ? (
        <button className={`${styles.disableJob} ${styles.jobBtn}`}>
          Disable Job
        </button>
      ) : (
        <button className={styles.jobBtn}>Enable Job</button>
      )}
    </div>
  );
}

export default function Jobs({}) {
  const [jobs, setJobs] = useState<JobDefinition[]>([]);

  const connectionContext = useContext(ConnectionContext);
  const connectionCtxt = connectionContext;

  (useEffect(() => {
    let unbind: null | (() => void) = null;

    const _init = async function () {
      if (connectionCtxt?.state.socket) {
        unbind = bindWSEvent(
          connectionCtxt?.state.socket,
          "jobs.list",
          (payload) => {
            const typedPayload = payload as unknown as JobDefinition[];
            setJobs(typedPayload);
          },
        );
      }
    };

    _init();

    return () => {
      unbind?.();
    };
  }),
    [connectionContext]);

  if (jobs.length === 0) return <>No Jobs Configured</>;

  return (
    <div className={styles.jobsList}>
      {jobs.map((job: JobDefinition) => {
        return <JobListEntry job={job} />;
      })}
    </div>
  );
}
