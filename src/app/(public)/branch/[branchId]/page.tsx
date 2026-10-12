import { redirect } from "next/navigation";

export default async function BranchSingularRedirectPage({
  params,
}: {
  params: Promise<{ branchId: string }>;
}) {
  const { branchId } = await params;
  redirect(`/branches/${branchId}`);
}
