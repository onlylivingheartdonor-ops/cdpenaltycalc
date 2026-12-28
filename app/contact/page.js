export const metadata = {
  title: "Contact | CD Penalty Calculator",
  description: "How to reach the people who run the CD Penalty Calculator.",
  alternates: { canonical: "https://www.cdpenaltycalc.com/contact" },
};

const text = { fontSize: "13px", lineHeight: "1.8", color: "#444", marginBottom: "1rem" };
const link = { color: "#0891b2" };

export default function Page() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "'DM Mono', monospace", color: "#1a1a1a", background: "#faf8f4", minHeight: "100vh" }}>
      <p style={{ fontSize: "12px", marginBottom: "1.5rem" }}>
        <a href="/" style={link}>← Back to CD Penalty Calculator</a>
      </p>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", marginBottom: "1.5rem" }}>Contact</h1>
      <p style={text}>For questions, corrections or problems with the calculator, email <a href="mailto:david@moneywisecalculator.com" style={link}>david@moneywisecalculator.com</a>.</p>
    </main>
  );
}
