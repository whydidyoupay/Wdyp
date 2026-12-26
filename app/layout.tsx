import "./globals.css";
const title = "WHY DID YOU PAY? — €2. One reason. No regrets.";
const description = "Pay €2. Tell us why. See why everyone else did.";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description }
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <header className="site-header">
      <a className="brand" href="/">WHY DID YOU PAY?</a>
      <a className="nav-link" href="/wall">WALL OF REASONS</a>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div><div className="footer-brand">WHY DID YOU PAY?</div><div>You pay once.<br/>You share why.<br/>The world reads.</div></div>
      <div className="footer-copy">
        <div className="footer-links"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/refunds">Refunds</a><a href="/contact">Contact</a></div>
        <p>© {new Date().getFullYear()} WHY DID YOU PAY?</p>
      </div>
    </footer>
  </body></html>;
}
