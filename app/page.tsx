import Link from "next/link";

const highlights = [
  {
    title: "Instant Greeting",
    description:
      "A warm hello crafted just for you, powered by modern web technologies and thoughtful design."
  },
  {
    title: "Responsive Experience",
    description:
      "Enjoy a seamless interaction across devices with a layout that adapts beautifully to every screen size."
  },
  {
    title: "Deploy-Ready",
    description:
      "Optimized for Vercel deployments, keeping performance, accessibility, and best practices in mind."
  }
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__badge">👋 Welcome</div>
        <h1 className="hero__title">Hi there, nice to meet you!</h1>
        <p className="hero__subtitle">
          This lightweight experience delivers a delightful greeting while showcasing a clean and
          modern Next.js setup ready for rapid iteration and deployment.
        </p>
        <div className="hero__cta">
          <Link className="button button--primary" href="#highlights">
            Explore highlights
          </Link>
          <Link className="button button--ghost" href="https://nextjs.org" target="_blank">
            Learn about Next.js
          </Link>
        </div>
      </section>

      <section id="highlights" className="highlights">
        {highlights.map(({ title, description }) => (
          <article key={title} className="card">
            <h2 className="card__title">{title}</h2>
            <p className="card__description">{description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        Crafted with ❤️ using Next.js &amp; Vercel • <span className="footer__year">{new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
