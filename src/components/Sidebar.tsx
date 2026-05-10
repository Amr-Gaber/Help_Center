import { useState, type JSX } from "react";
import type { Page } from "../App";


const navItems: {
  id: Page;
  label: string;
  section: string;
  badge?: string;
  icon: string;
  children?: {
    id: string;
    label: string;
    icon?: string;
  }[];
}[] = [
  
{
    id: "introduction",
    label: "Introduction",
    section: "main",
    icon: "introduction",
    children: [
      { id: "first steps", label: "First Steps" },
      { id: "controllers", label: "Controllers" },
      { id: "providers", label: "Providers" },
      { id: "modules", label: "Modules" },
      { id: "middleware", label: "Middleware" },
      { id: "pipes", label: "Pipes" },
      { id: "guards", label: "Guards" },
      { id: "interceptors", label: "Interceptors" },
      { id: "custom decorators", label: "Custom decorators" },
      
    ],
  },
{
    id: "overview",
    label: "Overview",
    section: "main",
    icon: "dashboard",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
{
    id: "fundamentals",
    label: "Fundamentals",
    section: "main",
    icon: "analytics",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },

  // Dropdown Example
  {
    id: "Techniques",
    label: "Techniques",
    section: "main",
    icon: "techniques",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },


 {
    id: "Security",
    label: "Security",
    section: "main",
    icon: "security",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
  
 {
    id: "Graphql",
    label: "GraphQL",
    section: "main",
    icon: "graphql",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
 {
    id: "Websockets",
    label: "WebSockets",
    section: "main",
    icon: "websockets",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
 {
    id: "NewDeployment",
    label: "New Deployment",
    section: "main",
    icon: "deployment",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
 {
    id: "StandaloneApps",
    label: "Standalone Apps",
    section: "main",
    icon: "apps",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
 {
    id: "Cli",
    label: "CLI",
    section: "main",
    icon: "cli",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },
 {
    id: "OpenApi",
    label: "OpenAPI",
    section: "main",
    icon: "openapi",
    children: [
      { id: "Security", label: "Security" },
      { id: "Graphql", label: "GraphQL" },
      { id: "Websockets", label: "WebSockets" },
      { id: "NewDeployment", label: "New Deployment" },
      { id: "StandaloneApps", label: "Standalone Apps" },
      { id: "Cli", label: "CLI" },
      { id: "OpenApi", label: "OpenAPI" },
    ],
  },


];
  


const Icon = ({ name, className }: { name: string; className?: string }) => {
  const icons: Record<string, JSX.Element> = {
    chevronDown: <polyline points="6 9 12 15 18 9" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={`nav-icon ${className ?? ""}`}
      style={{ width: 18, height: 18 }}
    >
      {icons[name] }
    </svg>
  );
};

interface SidebarProps {
  currentPage: Page;
  navigate: (page: Page) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({
  currentPage,
  navigate,
  isOpen,
  onToggle,
}: SidebarProps) {
  const sections = Array.from(new Set(navItems.map((n) => n.section)));
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({
    Techniques: true,
  });

  const toggleDropdown = (id: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <aside className={`sidebar ${isOpen ? "" : "closed"}`}>
      <nav className="sidebar-nav">
        {sections.map((section) => (
          <div key={section}>
            {navItems
              .filter((n) => n.section === section)
              .map((item) => {
                const isDropdown = !!item.children;
                const isOpenDropdown = openDropdowns[item.id];

                return (
                  <div key={item.id}>
                    {/* Main Item */}
                    <div
                      className={`nav-item ${
                        currentPage === item.id ? "active" : ""
                      }`}
                      onClick={() => {
                        if (isDropdown) {
                          toggleDropdown(item.id);
                        } else {
                          navigate(item.id);
                        }
                        navigate(item.id);
                      }}
                    >
                      <Icon name={item.icon} />
                      <span className="nav-label" style={{
                        fontWeight:1000
                    
                      }}>{item.label}</span>

                      {item.badge && (
                        <span className="nav-badge">{item.badge}</span>
                      )}

                      {isDropdown && (
                        <Icon
                          name="chevronDown"
                          className={
                            isOpenDropdown ? "rotate-180" : ""
                          }
                        />
                      )}
                    </div>

                    {/* Dropdown Children */}
                    {isDropdown && isOpenDropdown && (
                      <div
                        style={{
                          marginLeft: "24px",
                          borderLeft: "1px solid #e5e7eb",
                          paddingLeft: "12px",
                          
                       
                        }}
                      >
                        {item.children!.map((child) => (
                          <div

                            key={child.id}
                            className={`nav-item sub-item ${
                              currentPage === child.id ? "active" : ""
                            }`}
                         
                          >
                            <span className="nav-label" style={{
                              fontWeight:300
                            }}>
                              {child.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className="sidebar-toggle"
          onClick={onToggle}
          title="Toggle sidebar"
        >
         
        </button>
      </div>
    </aside>
  );
}