import { Link, NavLink } from "react-router";

export const PageHeader = () => {
  return (
    <div
      className="
        box-border
        rounded-4xl
        border border-solid border-slate-200
        bg-slate-50
        p-4 sm:p-6
        text-slate-900
        dark:border-slate-700
        dark:bg-slate-900
        dark:text-slate-100
      "
    >
      <h1 className="m-0 text-3xl sm:text-4xl font-bold">
        Ajarada
      </h1>

      <p className="mt-3 leading-relaxed">
        Avasta minevik Rapla ümber. Ajarada toob kokku Raplamaa
        ajalooõhtud, retked, töötoad ja kohtumised.
      </p>

      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Korraldaja: Rapla Ajalooklubi
      </p>

      <nav
        className="mt-4 flex flex-wrap items-center gap-2 sm:gap-4"
        aria-label="Põhinavigatsioon"
      >
        <Link
          to="/"
          className="
            rounded-lg px-3 py-2
            font-medium no-underline
            text-slate-700
            hover:bg-slate-200
            dark:text-slate-200
            dark:hover:bg-slate-700
          "
        >
          Kava
        </Link>

        <Link
          to="/korraldajast"
          className="
            rounded-lg px-3 py-2
            font-medium no-underline
            text-slate-700
            hover:bg-slate-200
            dark:text-slate-200
            dark:hover:bg-slate-700
          "
        >
          Korraldajast
        </Link>

        <NavLink
          to="/admin"
          className="
            rounded-lg px-3 py-2
            font-medium no-underline
            text-slate-700
            hover:bg-slate-200
            dark:text-slate-200
            dark:hover:bg-slate-700
          "
        >
          Haldus
        </NavLink>
      </nav>
    </div>
  );
};