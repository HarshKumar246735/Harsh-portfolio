import { createContext, useContext } from "react";

/* The profile that is watching, and what any part of the page can start:
   { profile, watchAs, replay, openProject }. Provided by Shell. */
export const SeriesContext = createContext(null);

export default function useSeries() {
  return useContext(SeriesContext);
}
