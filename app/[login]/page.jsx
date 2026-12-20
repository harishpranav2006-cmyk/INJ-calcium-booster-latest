import { notFound } from "next/navigation";
export default async function Login({ params }) {
  const { login } = await params;
  if (!["admin-login", "customer-login"].includes(login)) notFound();
  return (
    <main className="section section-soft">
      <div className="contact-panel mx-auto max-w-lg">
        <a href="/">← Back to website</a>
        <h1>{login === "admin-login" ? "Admin" : "Customer"} Login</h1>
        <p>Demo only. Sign-in is disabled.</p>
        {["email", "password"].map((type) => (
          <label key={type} className="block my-4 capitalize">
            {type}
            <input
              type={type}
              disabled
              className="block w-full rounded-xl border border-solid border-green-200 p-3"
            />
          </label>
        ))}
        <button disabled className="btn btn-primary">
          Sign In
        </button>
      </div>
    </main>
  );
}
