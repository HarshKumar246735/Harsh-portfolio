import KeepPlace from "@/shared/components/KeepPlace";
import VersionSwitcher from "@/shared/components/VersionSwitcher";

/* Stays mounted while the design below it changes. */
export default function PortfolioLayout({ children }) {
  return (
    <>
      <VersionSwitcher />
      {children}
      <KeepPlace />
    </>
  );
}
