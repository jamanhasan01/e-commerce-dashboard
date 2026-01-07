import SidebarDesktop from "./components/dashtop-sidebar";
import SidebarMobile from "./components/mobile-sidebar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Desktop Sidebar */}
      <SidebarDesktop />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b bg-background flex items-center gap-3 px-4">
          <SidebarMobile />
          <h1 className="font-semibold">Dashboard</h1>
        </header>

        {/* Content */}
        <main className="flex-1 p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
