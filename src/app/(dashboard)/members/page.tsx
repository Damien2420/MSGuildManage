import { mockMembers } from "@/lib/mock-data"
import Link from "next/link"

/**
 * 成員列表頁
 * @returns 成員列表頁面
 */
export default function MembersPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">成員</h1>
      {/* 手機一欄、中型螢幕兩欄、大螢幕三欄 */}
      <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {mockMembers.map(member => (
          <li key={member.id}>
            {/* 整張卡片都是連結，點擊範圍比只有文字大，手機上比較好點 */}
            <Link
              href={`/members/${member.id}`}
              className="flex items-center justify-between rounded-lg border border-zinc-200 px-4 py-3 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              {/* 已離開的成員以灰色顯示 */}
              <span className={member.isActive ? "font-medium" : "font-medium text-zinc-400"}>
                {member.name}
              </span>
              {!member.isActive && (
                <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  已離開
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}