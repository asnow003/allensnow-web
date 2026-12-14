"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { pages } from "@/lib/content";

/**
 * The old site used hash routes (allensnow.com/#/shuttlerun). Send those links to the new pages;
 * anything unknown (such as the retired #/unreal) stays on the home page.
 */
export default function HashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const match = window.location.hash.match(/^#\/([\w-]+)/);
    if (!match) return;
    const page = pages.find((p) => p.slug === match[1].toLowerCase());
    if (page) router.replace(`/${page.slug}`);
    else history.replaceState(null, "", "/");
  }, [router]);
  return null;
}
