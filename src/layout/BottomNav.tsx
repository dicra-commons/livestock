import { NavLink } from 'react-router-dom';
import { useMediaQuery } from 'react-responsive';

import { SvgIcon } from '@/components/ui/SvgIcon';
import HeatImpact from '@/assets/image/sidebar-icons/thi.svg?raw';
import HeatImpactActive from '@/assets/image/sidebar-icons/thi-active.svg?raw';
import Stats from '@/assets/image/sidebar-icons/stats.svg?raw';
import StatsActive from '@/assets/image/sidebar-icons/stats-active.svg?raw';
import Docs from '@/assets/image/sidebar-icons/docs.svg?raw';

const DOCS_URL = `${import.meta.env.VITE_REACT_DOCS_URL || 'https://docs.dicra.org'}/docs/user-guide/livestock/`;

const BottomNav = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  if (!isMobile) return null;

  const baseClasses = 'flex items-center justify-center p-2 rounded-lg transition-colors';

  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 bg-sidebar shadow-[0_-2px_6px_rgba(0,0,0,0.08)] border-t border-sidebar-border flex items-center justify-around z-999">
      <NavLink to="/" aria-label="Heat Impact" title="Heat Impact">
        {({ isActive }) => (
          <div
            className={`${baseClasses} ${
              isActive ? 'text-[#B25D34] hc:text-[#AA5932]' : 'text-[#6C6C6C]'
            }`}
          >
            <SvgIcon src={isActive ? HeatImpactActive : HeatImpact} size={24} />
          </div>
        )}
      </NavLink>

      <NavLink to="/statistics" aria-label="Statistics" title="Statistics">
        {({ isActive }) => (
          <div
            className={`${baseClasses} ${
              isActive ? 'text-[#B25D34] hc:text-[#AA5932]' : 'text-[#6C6C6C]'
            }`}
          >
            <SvgIcon src={isActive ? StatsActive : Stats} size={24} />
          </div>
        )}
      </NavLink>

      <a
        href={DOCS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Documentation"
        title="Documentation"
        className={`${baseClasses} text-[#6C6C6C]`}
      >
        <SvgIcon src={Docs} size={22} />
      </a>
    </div>
  );
};

export default BottomNav;
