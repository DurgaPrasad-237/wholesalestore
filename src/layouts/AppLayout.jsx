import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { SidebarProvider } from "../hooks/useSidebar";

export default function AppLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-paper">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
}
