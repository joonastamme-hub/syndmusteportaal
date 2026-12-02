import { Link, NavLink } from "react-router";

export const PageHeader = () => {
  return (
    <div className="page-header rounded-2xl p-4 sm:p-6">
      <h1 className="text-3xl sm:text-4xl font-bold">
        Ajarada
      </h1>

      <p className="mt-3 leading-relaxed">
        Avasta minevik Rapla ümber. Ajarada toob kokku Raplamaa
        ajalooõhtud, retked, töötoad ja kohtumised.
      </p>

      <p className="mt-2 text-sm">
        Korraldaja: Rapla Ajalooklubi
      </p>

      <nav
        className="site-nav mt-4 flex flex-wrap items-center gap-2 sm:gap-4"
        aria-label="Põhinavigatsioon"
      >
        <Link to="/">Kava</Link>
        <Link to="/korraldajast">Korraldajast</Link>
        <NavLink to="/admin">Haldus</NavLink>
      </nav>
    </div>
  );
};