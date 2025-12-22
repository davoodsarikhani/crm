import React from "react";
import TopBar from "./TopBar";
import SideNav from "./SideNav";

interface MainLayoutProps {
  children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="app-root">
      <TopBar />
      <div className="layout">
        <SideNav />
        <main className="content scroll-y-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
