import Sidebar from "@/component/Sidebar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex gap-3">
      <Sidebar />
      {children}
    </div>
  );
};

export default DashboardLayout;
