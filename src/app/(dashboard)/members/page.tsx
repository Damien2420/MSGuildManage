import { MemberSearch } from "@/features/members/components/member-search";
import { mockMembers } from "@/lib/mock-data"

/**
 * 成員列表頁
 * @returns 成員列表頁面
 */
export default async function MembersPage({ searchParams }: PageProps<"/members">) {
  const { query } = await searchParams;
  const initialKeyword = typeof query === "string" ? query : "";

  return (
    <>
      <h1 className="text-2xl font-semibold">成員</h1>
      <MemberSearch members={mockMembers} initialKeyword={initialKeyword}/>
    </>
  );
}