import Link from "next/link";

export default function index() {
  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <h1 className="title">Two ways to render a list</h1>
          <p className="subtitle">Pick a route</p>
        </div>

        <div className="list">
          <Link href="/props" className="row">
            <div className="meta">
              <span className="name">/props</span>
              <span className="role">
                Typed, constrained. ListLayout owns iteration.
              </span>
            </div>
          </Link>

          <Link href="/children" className="row">
            <div className="meta">
              <span className="name">/children</span>
              <span className="role">
                Flexible, loose. Caller owns iteration.
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
