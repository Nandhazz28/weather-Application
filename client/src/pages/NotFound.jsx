import { Link } from "react-router-dom";
import Button from "../components/common/Button.jsx";

const NotFound = () => (
  <section className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass-500">404</p>
    <h1 className="font-display text-3xl italic text-parchment-050">Off the map.</h1>
    <p className="text-sm text-parchment-050/70">This page doesn't exist. Let's get you back to clearer skies.</p>
    <Link to="/">
      <Button variant="primary">Back home</Button>
    </Link>
  </section>
);

export default NotFound;