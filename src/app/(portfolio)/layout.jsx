import StartAtTop from "@/shared/components/StartAtTop";
import VersionSwitcher from "@/shared/components/VersionSwitcher";

/* Stays mounted while the design below it changes. */
export default function PortfolioLayout({ children }) {
  return (
    <>
      <VersionSwitcher />
      {children}
      <StartAtTop />
    </>
  );
}
