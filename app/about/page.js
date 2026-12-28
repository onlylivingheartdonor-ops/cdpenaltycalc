export const metadata = {
  title: "About | CD Penalty Calculator",
  description: "What the CD Penalty Calculator does and who runs it.",
  alternates: { canonical: "https://www.cdpenaltycalc.com/about" },
};

const text = { fontSize: "13px", lineHeight: "1.8", color: "#444", marginBottom: "1rem" };
const link = { color: "#0891b2" };

export default function Page() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "'DM Mono', monospace", color: "#1a1a1a", background: "#faf8f4", minHeight: "100vh" }}>
      <p style={{ fontSize: "12px", marginBottom: "1.5rem" }}>
        <a href="/" style={link}>← Back to CD Penalty Calculator</a>
      </p>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", marginBottom: "1.5rem" }}>About</h1>
      <p style={text}>CD Penalty Calculator is a free tool for estimating what it costs to cash in a Certificate of Deposit early. It shows the interest earned, the penalty and what you would walk away with.</p>
      <p style={text}>It is run by MoneyWise Calculators, a network of free online financial tools. The numbers you type stay in your browser.</p>
      <p style={text}>Results are estimates, not financial advice. Your bank's deposit agreement sets the actual penalty.</p>
      <p style={text}>Questions or corrections: <a href="/contact" style={link}>contact us</a>.</p>
    </main>
  );
}
