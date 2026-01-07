import { SidebarContent } from "./sidebar-content";

export default function SidebarDesktop() {
  return (
    <aside className="hidden md:block">
      <SidebarContent />
    </aside>
  );
}
