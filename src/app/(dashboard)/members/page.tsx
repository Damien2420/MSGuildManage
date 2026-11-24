import { MemberSearch } from "@/features/members/components/member-search";
import { getMembers } from "@/features/members/queries";

/**
 * 成員列表頁
 * @returns 成員列表頁面
 */
export default async function MembersPage({ searchParams }: PageProps<"/members">) {
  const { query } = await searchParams;
  const initialKeyword = typeof query === "string" ? query : "";

  const members = await getMembers({ keyword: initialKeyword, isActive: true });

  return (
    <>
      <h1 className="text-2xl font-semibold">成員</h1>
      <MemberSearch members={members} initialKeyword={initialKeyword}/>
    </>
  );
}