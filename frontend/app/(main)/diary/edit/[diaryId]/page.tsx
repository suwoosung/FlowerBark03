import DiaryEditor from "@/components/features/diary/DiaryEditor";

interface Props {
  params: Promise<{ diaryId: string }>;
}

export default async function DiaryEditPage({ params }: Props) {
  const { diaryId } = await params;

  return <DiaryEditor mode="edit" diaryId={diaryId} />;
}
