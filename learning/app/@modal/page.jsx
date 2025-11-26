import Link from "next/link";

export default function LoginModal() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ background: "white", padding: "20px", borderRadius: "8px" }}>
        <h2>Login Popup</h2>

        <p>This is a modal.</p>

        {/* Close modal → go back */}
        <Link href="/">Close</Link>
      </div>
    </div>
  );
}
