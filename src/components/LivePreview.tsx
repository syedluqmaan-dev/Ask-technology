"use client";

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Inside the CMS live preview: refreshes the page as editors type. Only rendered in draft mode.
 * The CMS and the preview run on the same address (Netlify preview, localhost or the live domain), so the save
 * messages are accepted from this page's own origin rather than a fixed site URL.
 */
export function LivePreview({ serverURL }: { serverURL: string }) {
  const router = useRouter();
  const [origin, setOrigin] = useState<string | null>(null);
  useEffect(() => setOrigin(window.location.origin || serverURL), [serverURL]);
  if (!origin) return null;
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origin} />;
}
