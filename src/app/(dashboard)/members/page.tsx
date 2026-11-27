import { createMember } from "@/features/members/actions";
import { MemberForm } from "@/features/members/components/member-form";
import { MemberSearch } from "@/features/members/components/member-search";
import { getMembers } from "@/features/members/queries";

/**
 * 成員列表頁
 * @returns 成員列表頁面
 */
export default async function MembersPage({ searchParams }: PageProps<"/members">) {
  const { query } = await searchParams;
  const initialKeyword = typeof query === "string" ? query : "";

  const members = await getMembers({ keyword: initialKeyword });

  return (
    <>
      <h1 className="text-2xl font-semibold">成員</h1>
      <MemberForm action={createMember} submitLabel="新增成員" />
      <MemberSearch members={members} initialKeyword={initialKeyword} />
    </>
  );
}
