import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex">
      <AppSidebar />
      {/* Main content offset for sidebar */}
      <main className="flex-1 ml-[80px] p-4 md:p-8 max-w-5xl">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
