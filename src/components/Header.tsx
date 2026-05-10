import type { Page } from "../App";

const pageIcons: Record<Page, JSX.Element> = {
 
};

interface HeaderProps {
  currentPage: Page;
  onMenuToggle: () => void;
  navigate: (page: Page) => void;
}

export default function Header({ currentPage, onMenuToggle }: HeaderProps) {
  return (
    <header className="header">
      <button className="header-menu-btn icon-btn" onClick={onMenuToggle}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: 17, height: 17 }}>
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <div className="header-breadcrumb">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="breadcrumb-icon">
          {pageIcons[currentPage]}
        </svg>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{currentPage}</span>
      </div>

      <div className="header-spacer" />

      <div className="header-actions">
      
      </div>
    </header>
  );
}
