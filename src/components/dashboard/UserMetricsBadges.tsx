import React from 'react';
import { Sprout, Heart, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useUserStats } from '@/hooks/useUserStats';
import { useNavigate } from 'react-router-dom';
import { useGardenToggle } from '@/context/GardenToggleContext';

export const UserMetricsBadges: React.FC = () => {
  const { stats, isLoading } = useUserStats();
  const navigate = useNavigate();
  const { setActiveView } = useGardenToggle();

  const handleMetricClick = (path: string, view?: 'plants' | 'spaces') => {
    if (view) {
      setActiveView(view);
    }
    navigate(path);
  };

  const metrics = [
    {
      icon: Sprout,
      label: 'Plants',
      value: stats?.total_plants ?? 0,
      color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
      path: '/garden',
      view: 'plants' as const
    },
    {
      icon: Heart,
      label: 'Wish',
      value: stats?.wishlist_plants ?? 0,
      color: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
      path: '/wishlist'
    },
    {
      icon: MessageCircle,
      label: 'Lilly',
      value: stats?.sage_interactions ?? 0,
      color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
      path: '/ai-companion'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-100 to-sky-100 dark:from-emerald-900/20 dark:to-sky-900/20 p-3 md:p-4 rounded-xl shadow-sm border border-border/50">
      <div className="flex gap-1 md:gap-2">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <Badge
              key={index}
              variant="secondary"
              className={`flex-1 px-2 py-3 md:px-3 md:py-2 text-sm md:text-base font-medium flex flex-col items-center justify-center gap-1 min-w-0 min-h-[4rem] md:min-h-[3.5rem] ${metric.color} border-0 cursor-pointer hover:opacity-80 transition-opacity`}
              onClick={() => handleMetricClick(metric.path, 'view' in metric ? metric.view : undefined)}
            >
              <IconComponent size={20} className="flex-shrink-0 md:hidden" />
              <IconComponent size={16} className="flex-shrink-0 hidden md:block" />
              <span 
                className="font-semibold text-base md:text-lg transition-all duration-300 ease-in-out min-w-[1.5rem] text-center"
              >
                {isLoading ? '—' : metric.value}
              </span>
              <span className="text-xs md:text-sm opacity-80 text-center">{metric.label}</span>
            </Badge>
          );
        })}
      </div>
    </div>
  );
};
