import { useEffect, useState } from "react";
import { siteById } from "./data";
import Hub from "./pages/Hub";
import SitePage from "./pages/SitePage";

const parse = () => window.location.hash.replace(/^#\/?/, "").split("/")[0] || "";

export default function App() {
  const [route, setRoute] = useState(parse());

  useEffect(() => {
    const onHash = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const site = siteById(route);
  useEffect(() => {
    document.title = site
      ? `${site.years} — ${site.title} · Памятники Беларуси`
      : "Памятники Беларуси — путешествие сквозь века";
  }, [site]);

  return site ? <SitePage key={site.id} site={site} /> : <Hub key="hub" />;
}
