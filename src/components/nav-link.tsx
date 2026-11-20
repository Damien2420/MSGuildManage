"use client"

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation"

/**
 * 判斷導覽連結是否對應目前所在的頁面
 * @param pathname 目前網址的路徑，例如 "/members/1"
 * @param href 導覽連結指向的路徑，例如 "/members"
 * @returns 連結本身或其子路徑是目前頁面時回傳 true
 */
function isCurrentPath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * 導覽列的單一連結，依目前網址決定是否高亮
 * @param props.href 連結指向的路徑
 * @param props.label 連結顯示的文字
 * @returns 導覽連結元素，目前頁面會帶有 aria-current="page"
 */
export function NavLink({ href, label }:{ href:string, label:string }) {
    const pathname = usePathname();
    const isCurrent = isCurrentPath(pathname, href);

    return(
        <Link
            href={href}
            className={cn("text-muted-foreground hover:text-foreground", 
                        isCurrent && "font-medium text-foreground")}
            aria-current={isCurrent ? "page" : undefined}
        >
            {label}
        </Link>
    )
}