import { BandRow, DmsWordmark } from "./brand-band";

// Navy footer opened by a row of brand band tiles, with the DMS letters in white.
export function SiteFooter({ page = "home" }: { page?: "home" | "pricing" }) {
  const home = page === "home" ? "" : "/";
  const columns = [
    { title: "Platform", links: [["Dashboard", `${home}#features`], ["Front desk", `${home}#features`], ["Reservations", `${home}#features`], ["Rooms and rates", `${home}#features`]] },
    { title: "Operations", links: [["Housekeeping", `${home}#features`], ["Night audit", `${home}#features`], ["Financials", `${home}#features`], ["Reports", `${home}#features`]] },
    { title: "Distribution", links: [["Channel manager", `${home}#platform`], ["Travel agents", `${home}#features`], ["Booking engine", `${home}#features`]] },
    { title: "Company", links: [["Pricing", "/pricing"], ["FAQ", `${home}#faq`], ["Request a demo", `${home}#request-demo`], ["Sign in", "/login"]] }
  ];

  return (
    <footer className="siteFooter">
      <BandRow className="footerBand" pattern="abcdefbaecfdacbdfeabcdefbaecfdacbdfe" />
      <div className="footerTop section">
        <div className="footerBrand">
          <a className="brand footerWordmark" href={`${home}#top`} aria-label="Destination Management System home">
            <DmsWordmark />
            <span>Destination Management System</span>
          </a>
          <p>Reservations, rooms, the front desk, housekeeping, invoices and your channels in one workspace.</p>
        </div>
        <div className="footerLinks">
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="footerBottom section">
        <span>© 2026 Destination Management System</span>
        <div><a href="https://dms.lk/privacy-policy" target="_blank" rel="noreferrer">Privacy policy</a></div>
      </div>
    </footer>
  );
}
