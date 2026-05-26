
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'rectangle' | 'circle' | 'text';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export const Skeleton = ({ 
  className, 
  variant = 'rectangle',
  width,
  height,
  lines = 1
}: SkeletonProps) => {
  const baseClass = 'animate-pulse bg-muted rounded';
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'circle':
        return 'rounded-full aspect-square';
      case 'text':
        return 'h-4 rounded';
      case 'rectangle':
      default:
        return 'rounded';
    }
  };

  const style = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }, (_, i) => (
          <div
            key={i}
            className={cn(
              baseClass,
              getVariantClasses(),
              i === lines - 1 ? 'w-3/4' : 'w-full',
              className
            )}
            style={style}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClass, getVariantClasses(), className)}
      style={style}
    />
  );
};

export const PlantCardSkeleton = () => (
  <div className="p-4 border border-emerald-100 rounded-lg space-y-3 bg-white">
    <div className="h-[200px] bg-emerald-50 rounded animate-pulse" />
    <div className="h-4 bg-emerald-100 rounded animate-pulse w-4/5" />
    <div className="h-4 bg-emerald-50 rounded animate-pulse w-3/5" />
    <div className="flex gap-2">
      <div className="h-6 w-16 bg-emerald-100 rounded-full animate-pulse" />
      <div className="h-6 w-20 bg-emerald-100 rounded-full animate-pulse" />
    </div>
  </div>
);

export const PlantTableRowSkeleton = () => (
  <tr>
    <td className="p-4">
      <div className="w-12 h-12 rounded-full bg-emerald-100 animate-pulse" />
    </td>
    <td className="p-4">
      <div className="h-4 w-[120px] bg-emerald-100 rounded animate-pulse" />
    </td>
    <td className="p-4">
      <div className="h-4 w-[100px] bg-emerald-50 rounded animate-pulse" />
    </td>
    <td className="p-4">
      <div className="h-6 w-20 bg-emerald-100 rounded animate-pulse" />
    </td>
    <td className="p-4">
      <div className="h-4 w-[90px] bg-emerald-50 rounded animate-pulse" />
    </td>
    <td className="p-4">
      <div className="h-6 w-[70px] bg-emerald-100 rounded animate-pulse" />
    </td>
  </tr>
);
