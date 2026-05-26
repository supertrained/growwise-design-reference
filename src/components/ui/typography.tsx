import React from "react";
import { cn } from "@/lib/utils";

// Centralized typography components to ensure consistency across the app
// Sizes chosen to match current design density while providing clear hierarchy

export interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement> {}

export const H1: React.FC<TypographyProps> = ({ className, ...props }) => (
  <h1
    className={cn(
      "text-3xl md:text-4xl font-bold tracking-tight leading-tight text-foreground",
      className
    )}
    {...(props as any)}
  />
);

export const H2: React.FC<TypographyProps> = ({ className, ...props }) => (
  <h2
    className={cn(
      "text-2xl md:text-3xl font-semibold tracking-tight leading-snug text-foreground",
      className
    )}
    {...(props as any)}
  />
);

export const H3: React.FC<TypographyProps> = ({ className, ...props }) => (
  <h3
    className={cn(
      "text-xl md:text-2xl font-semibold leading-snug text-foreground",
      className
    )}
    {...(props as any)}
  />
);

export const H4: React.FC<TypographyProps> = ({ className, ...props }) => (
  <h4
    className={cn(
      "text-lg md:text-xl font-semibold leading-snug text-foreground",
      className
    )}
    {...(props as any)}
  />
);

export const P: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-base leading-6 text-foreground", className)} {...props} />
);

export const Lead: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-lg md:text-xl text-muted-foreground leading-7", className)} {...props} />
);

export const Small: React.FC<React.HTMLAttributes<HTMLSpanElement>> = ({ className, ...props }) => (
  <span className={cn("text-sm leading-5 text-muted-foreground", className)} {...props} />
);

export const Muted: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-xs leading-5 text-muted-foreground", className)} {...props} />
);
