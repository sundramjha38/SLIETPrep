import DashboardNavbar from "../components/dashboard/DashboardNavbar";

// see varient here is used to decide the toggle between the dashboard and the profile icon in the navabar of the page hassidebar will make it easy to provide sidebar if we dont want then simple false as used in the profile page onmenu click if it is there then the function that it will perform on the clicking .
// for the children part i do nothave any idea currently 
function AppLayout({
  children,
  variant = "dashboard",
  hasSidebar = false,
  onMenuClick,
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <DashboardNavbar
        variant={variant}
        hasSidebar={hasSidebar}
        onMenuClick={onMenuClick}
      />

      <main className="pt-16">{children}</main>
    </div>
  );
}

export default AppLayout;
