"use client";

import { Component } from "react";
import { useVersion } from "@/shared/components/VersionSwitcher";

const LINE = 120; /* px from the top: the section crossing it is being read */

const readSections = () =>
  [...document.querySelectorAll("main section[id]")].map((section) => {
    const { top, height } = section.getBoundingClientRect();
    return { id: section.id, top, height };
  });

/* Designs have different heights, so the same scroll offset would land in
   another section. This keeps the reader at the same point of the same section,
   or starts at the top of a design that has no such section.
   A class, because only getSnapshotBeforeUpdate can measure the old design
   right before React replaces it. */
class Keeper extends Component {
  getSnapshotBeforeUpdate(previous) {
    if (previous.version === this.props.version || window.scrollY < LINE) return null;
    const sections = readSections();
    const index = sections.findLastIndex(({ top }) => top <= LINE);
    if (index < 0) return { ids: [] };
    const { top, height } = sections[index];
    return {
      progress: (LINE - top) / height,
      /* The section first, then the ones before it, in case this design does
         not have it. */
      ids: sections.slice(0, index + 1).map(({ id }) => id).reverse(),
    };
  }

  componentDidUpdate(previous, _state, place) {
    if (previous.version === this.props.version) return;
    /* V1 only lays out its sections as they come near the screen. Finding a
       place in it needs their real heights (see AgentLayer, which resets this).
       Laying out all of V1 at once is slow, so it is only asked for when there
       is a place to find, and only while V1 is the design on screen: a class
       left behind would make V1 lay out everything the next time it opens. */
    const root = document.documentElement;
    root.classList.remove("hero-first");
    root.classList.toggle(
      "full-layout",
      Boolean(place) && Boolean(document.querySelector("[data-agent-root]"))
    );
    if (!place) return;

    const sections = readSections();
    const id = place.ids.find((name) => sections.some((item) => item.id === name));
    const target = sections.find((item) => item.id === id);
    if (!target) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const progress = id === place.ids[0] ? place.progress : 0;
    window.scrollBy({
      top: target.top + target.height * progress - LINE,
      behavior: "instant",
    });
  }

  render() {
    return null;
  }
}

/* Rendered after the page, so the new design is in place when it runs. */
export default function KeepPlace() {
  return <Keeper version={useVersion()} />;
}
