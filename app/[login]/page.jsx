import { notFound } from "next/navigation";
export default async function Login({ params }) {
  const { login } = await params;
  if (!["admin-login", "customer-login"].includes(login)) notFound();
  return (
    <main className="login-page">
      <div className="contact-panel login-card">
        <a className="btn btn-outline back-pill" href="/">
          ← Back to website
        </a>
        <h1>{login === "admin-login" ? "Admin" : "Customer"} Login</h1>
        <p className="login-note">Demo only. Sign-in is disabled.</p>
        <div className="login-fields">
          {["email", "password"].map((type) => (
            <label key={type} className="login-label">
              {type}
              <input type={type} disabled className="login-input" />
            </label>
          ))}
        </div>
        <button disabled className="btn btn-primary login-submit">
          Sign In
        </button>
      </div>
    </main>
  );
}
