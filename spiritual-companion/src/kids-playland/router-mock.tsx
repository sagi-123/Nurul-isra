import React from "react";

// Mocks for TanStack Router/Start to allow repo code to run without modification
export const Link = ({ to, children, className, onClick, style }: any) => {
  const handleClick = (e: any) => {
    e.preventDefault();
    if (onClick) onClick(e);
    window.dispatchEvent(new CustomEvent("playland-nav", { detail: to }));
  };
  return (
    <button onClick={handleClick} className={className} style={style}>
      {children}
    </button>
  );
};

export const createFileRoute = (path: string) => (config: any) => config;

export const useRouter = () => ({
  invalidate: () => window.location.reload(),
});

export const useRouteContext = () => ({
  queryClient: {
    invalidateQueries: () => {},
  },
});

export const HeadContent = () => null;
export const Scripts = () => null;
export const Outlet = () => null;
