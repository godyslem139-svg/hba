"use client";

import { usePathname } from "next/navigation";

export default function StudioChromeGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) return null;

  return <>{children}</>;
}
