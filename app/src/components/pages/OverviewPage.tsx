// import styles from "../pages.module.css";
import page_styles from "./overviewpage.module.css";

import PCStatus from "../widgets/PCStatus";
import Card from "../shared/Card";
import Gamepad from "../../icons/gamepad";
import { ServerList } from "../widgets/ServerList";
import { ActivityLog } from "../widgets/ActivityLog";
import JobsHistory from "../widgets/JobsHistory";
import newServer from "../../api/newServer";
import { useContext, useEffect, useState } from "react";
import { ConnectionContext } from "../../providers/ConnectionProvider";
import { bindWSEvent } from "../../utils/websocketEvent";
import GlobeIcon from "../../icons/globe";

export default function OverviewPage({}: {}) {
  //needs manifest list.
  const [showPopover, setShowPopover] = useState<boolean>(false);
  const [manifests, setManifests] = useState<string[]>([]);

  const togglePopover = () => {
    setShowPopover(!showPopover);
  };

  const connectionContext = useContext(ConnectionContext);
  const connectionCtxt = connectionContext;

  (useEffect(() => {
    let unbind: null | (() => void);

    const _init = async function () {
      if (connectionCtxt?.state.socket) {
        unbind = bindWSEvent(
          connectionCtxt?.state.socket,
          "server.status",
          (payload) => {
            setManifests(payload.manifests);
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

  const validateNewServer = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.bubbles = false;

    const validInput = e.currentTarget.checkValidity();
    if (!validInput) return;

    const manifest = e.currentTarget.querySelector("select")?.value || "";
    const instanceName = e.currentTarget.querySelector("input")?.value || "";

    await newServer(manifest, instanceName);

    setShowPopover(false);
    return;
  };

  return (
    <>
      <section
        inert={showPopover}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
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
          <button
            className={page_styles["btn-addServer"]}
            onClick={togglePopover}
          >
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
      <dialog open={showPopover} className={page_styles.dialog}>
        <div className={page_styles.dialog_header}>
          <div className={page_styles.dialog_title}>New Server Instance</div>
          <button className={page_styles.dialog_close} onClick={togglePopover}>
            X
          </button>
        </div>
        <div className={page_styles.dialog_body}>
          current manifests:{" "}
          <ul>
            {manifests.map((manifest) => {
              return <li>{manifest}</li>;
            })}
          </ul>
          <form onSubmit={validateNewServer} noValidate>
            <label htmlFor="instanceType">Manifest to install:</label>
            <div className={page_styles.dialog_select_wrapper}>
              <Gamepad cssClassName={page_styles.dialog_select_icon} />
              <select
                name="instanceType"
                className={page_styles.dialog_select}
                required
              >
                {manifests.map((manifest) => {
                  return (
                    <option key={`manifest-${manifest}`} value={manifest}>
                      {manifest}
                    </option>
                  );
                })}
              </select>
            </div>
            <label htmlFor="instanceName">
              Instance name: (min. 8 characters)
            </label>
            <div className={page_styles.dialog_text_wrapper}>
              <GlobeIcon cssClassName={page_styles.dialog_select_icon} />
              <input
                type="text"
                name="instanceName"
                className={page_styles.dialog_text}
                required
                minLength={8}
              ></input>
            </div>
            <div className={page_styles.dialog_controls}>
              <button className={page_styles.cancelBtn} onClick={togglePopover}>
                Cancel
              </button>
              <button className={page_styles.submitBtn} type="submit">
                Create
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
