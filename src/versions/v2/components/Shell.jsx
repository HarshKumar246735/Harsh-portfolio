"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { PROJECTS } from "@/shared/data/portfolio";
import { PROFILES } from "../content";
import styles from "../series.module.css";
import Cursor from "./Cursor";
import Explore from "./Explore";
import Header from "./Header";
import Hero from "./Hero";
import Opening from "./Opening";
import ProjectDialog from "./ProjectDialog";
import useReveal from "./useReveal";
import { SeriesContext } from "./useSeries";

const TOAST = 3600; /* ms */

/* scene: "boot" (dark, before the script runs) > "intro" > "profiles" > "page".
   Every visit and every refresh starts with the opening. */
export default function Shell({ fonts, sections, ending }) {
  const [scene, setScene] = useState("boot");
  const [profileId, setProfileId] = useState(PROFILES[0].id);
  const [run, setRun] = useState(0); /* plays the hero's entrance again */
  const [toast, setToast] = useState(null);
  const [projectId, setProjectId] = useState(null);
  const profile = PROFILES.find(({ id }) => id === profileId);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setScene("intro"));
    return () => cancelAnimationFrame(frame);
  }, []);

  const covered = scene === "intro" || scene === "profiles";

  useEffect(() => {
    if (!covered) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [covered]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST);
    return () => clearTimeout(timer);
  }, [toast]);

  const watchAs = useCallback((id, { announce = false } = {}) => {
    const next = PROFILES.find((item) => item.id === id);
    setProfileId(id);
    setScene("page");
    setRun((count) => count + 1);
    if (announce) {
      const text = next.text[0].toLowerCase() + next.text.slice(1);
      setToast(`Now watching as ${next.name}: ${text}`);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const series = useMemo(
    () => ({
      profile,
      watchAs,
      replay: () => setScene("intro"),
      openProject: setProjectId,
    }),
    [profile, watchAs]
  );

  const root = useReveal(profileId);

  return (
    <SeriesContext value={series}>
      <div ref={root} className={`${styles.root} ${fonts}`} data-scene={scene}>
        <noscript>
          <style>{`[data-opening]{display:none!important}[data-enter]{opacity:1!important}`}</style>
        </noscript>

        <div inert={covered}>
          <Header />
          <main>
            <Hero key={run} />
            <Explore />
            {profile.order.map((id) => (
              <Fragment key={id}>{sections[id]}</Fragment>
            ))}
            {ending}
          </main>
        </div>

        <Opening scene={scene} setScene={setScene} />
        <p role="status" className={styles.toast} data-shown={toast ? "" : undefined}>
          {toast}
        </p>
        <ProjectDialog
          project={PROJECTS.find(({ id }) => id === projectId)}
          onClose={() => setProjectId(null)}
        />
        <Cursor root={root} />
      </div>
    </SeriesContext>
  );
}
