import { Link } from "react-router";
import { Menu, Moon, Search, Sun, User , Grid} from "react-feather";
import { useTheme } from "../../context/ThemeContext";


function DashboardNavbar({
  variant = "dashboard",
  hasSidebar = false,
  onMenuClick,
}) {
  // theme context
  const { theme, toggleTheme } = useTheme();
  const showSearch = variant !== "profile";
  const showProfile = variant === "dashboard";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="flex h-16 min-w-0 items-center gap-2 px-2 sm:gap-3 sm:px-6">
        {/* here the only function of the hassidebar is to check whether the layout has sidebar or not so that we can adjust the navbar accordingly and have menu option that is three line on small screen like the phone  */}
        {hasSidebar && (
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} strokeWidth={1.8} />
          </button>
        )}

        {/* Logo */}
        <Link
          to="/dashboard"
          className="shrink-0 text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white"
        >
          SLIETPrep
        </Link>

        {/* Search */}
        {showSearch && (
          <div className="relative ml-auto min-w-0 flex-1 max-w-md">
            <Search
              size={17}
              strokeWidth={1.8}
              className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 text-slate-400 min-[420px]:block"
            />

            <input
              type="text"
              placeholder="Search questions, papers..."
              aria-label="Search questions and papers"
              className="h-9 w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white min-[420px]:pl-9 min-[420px]:pr-3 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900"
            />
          </div>
        )}

        {/* Keeps Profile controls on the right */}
        {!showSearch && <div className="ml-auto" />}

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={17} strokeWidth={1.8} />
          ) : (
            <Sun size={17} strokeWidth={1.8} />
          )}
        </button>

        {/* Page navigation */}
        {showProfile ? (
          <Link
            to="/profile"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Profile"
          >
            <User size={17} strokeWidth={1.8} />
          </Link>
        ) : (
          <Link
            to="/dashboard"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Dashboard"
          >
            <Grid size={17} strokeWidth={1.8} />
          </Link>
        )}
      </div>
    </header>
  );
}

export default DashboardNavbar;
