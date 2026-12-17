import * as React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/** Centers page content within a consistent 12-column max width and horizontal padding. */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
