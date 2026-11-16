import { NavBar } from "@/components/nav-bar";

/**
 * 共用版面：上方為導覽列，下方為頁面內容
 * @param props.children 目前路由的頁面內容
 * @returns 含導覽列的版面
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
    </>
  );
}