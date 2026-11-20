"use client"

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MockMember } from "@/lib/mock-data";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * 成員搜尋與列表，依輸入的關鍵字即時篩選成員名稱（不分大小寫、包含即符合）
 * @param props.members 要顯示與篩選的完整成員清單，由 Server Component 傳入
 * @param props.initialKeyword 從網址 query 參數讀出的初始關鍵字，沒有時為空字串
 * @returns 搜尋輸入框與篩選後的成員卡片列表，沒有符合的成員時顯示提示文字
 */
export function MemberSearch({ members, initialKeyword }: { members:MockMember[], initialKeyword:string }) {
    const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [searchKeyword, setSearchKeyword] = useState(initialKeyword);
    const router = useRouter();
    const pathname = usePathname();

    const lowercaseKeyword = searchKeyword.toLowerCase();
    const filteredMembers = members.filter((member) => member.name.toLowerCase().includes(lowercaseKeyword))

    function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
        const keyword = event.target.value;
        setSearchKeyword(keyword);

        // 取消上一次還沒執行的網址更新
        if(debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // 設定計時器
        debounceTimerRef.current = setTimeout(() => {
            // 設定 searchParams
            const searchParams = new URLSearchParams();
            if(keyword) {
                searchParams.set("query", keyword);
            }
            const queryString = searchParams.toString();

            router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
        }, 300);
    }

    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, []);

    return(
        <>
            <Input 
                type="search"
                value={searchKeyword}
                onChange={handleSearch}
                placeholder="搜尋成員名稱" 
                aria-label="搜尋成員名稱"
                className="mt-6"
            />
            { filteredMembers.length === 0 ? 
              (<p className="mt-6 text-muted-foreground">找不到符合的成員</p>) : 
                /* 手機一欄、中型螢幕兩欄、大螢幕三欄 */
              (<ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {filteredMembers.map(member => (
                    <li key={member.id}>
                        {/* 整張卡片都是連結，點擊範圍比只有文字大，手機上比較好點 */}
                        <Link
                            href={`/members/${member.id}`}
                            className="flex items-center justify-between rounded-lg border px-4 py-3 hover:bg-muted"
                        >
                            {/* 已離開的成員以灰色顯示 */}
                            <span className={member.isActive ? "font-medium" : "font-medium text-muted-foreground"}>
                                {member.name}
                            </span>
                            {!member.isActive && <Badge variant="secondary">已離開</Badge>}
                        </Link>
                    </li>
                ))}
            </ul>)}
        </>
    )
}