import { NavLink } from "./nav-link";

/** 導覽列的連結項目 */
const navigationItems = [
  { href: "/", label: "儀表板" },
  { href: "/members", label: "成員" },
  { href: "/weeks", label: "週次紀錄" },
  { href: "/upload", label: "上傳截圖" },
  { href: "/analysis", label: "活躍度分析" },
];

/**
 * 網站頂部導覽列
 * @returns 導覽列元素
 */
export function NavBar() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
        <span className="font-semibold">公會活躍度</span>
        <ul className="flex gap-4 text-sm">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href} label={item.label} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}