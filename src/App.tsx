import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./styles/globals.css";
import Introduction from "./pages/Introduction";
import Overview from "./pages/Overview";
import Fundamentals from "./pages/Fundamentals";
import Techniques from "./pages/Techniques";
import Security from "./pages/Security";
import Graphql from "./pages/Graphql";
import Websockets from "./pages/Websockets";
import NewDeployment from "./pages/NewDeployment";
import StandaloneApps from "./pages/StandaloneApps";
import Cli from "./pages/Cli";
import OpenApi from "./pages/OpenApi";

export type Page = | "introduction" |"overview" | "fundamentals" | "Techniques" | "Security" | "Graphql" | "Websockets" | "NewDeployment" | "StandaloneApps" | "Cli" | "OpenApi"; 

const pageComponents: Record<Page, React.FC<{ navigate: (page: Page) => void }>> = {
  introduction: Introduction,
  overview: Overview,
  fundamentals: Fundamentals,
  Techniques: Techniques,
  Security: Security,
  Graphql: Graphql,
  Websockets: Websockets,
  NewDeployment: NewDeployment,
  StandaloneApps: StandaloneApps,
  Cli: Cli,
  OpenApi: OpenApi,

};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  const navigate = (page: Page) => {
    if (page === currentPage) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setTransitioning(false);
    }, 180);
  };

  const PageComponent = pageComponents[currentPage];

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        navigate={navigate}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
      />
      <div className={`main-area ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <Header
          currentPage={currentPage}
          onMenuToggle={() => setSidebarOpen((v) => !v)}
          navigate={navigate}
        />
        <main className={`page-content ${transitioning ? "page-exit" : "page-enter"}`}>
          <PageComponent navigate={navigate} />
        </main>
      </div>
    </div>
  );
}