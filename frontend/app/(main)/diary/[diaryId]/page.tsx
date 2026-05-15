import DiaryDetail from "@/components/features/diary/DiaryDetail";

interface Props {
  params: Promise<{ diaryId: string }>;
}

export default async function DiaryDetailPage({ params }: Props) {
  const { diaryId } = await params;

  return <DiaryDetail diaryId={diaryId} />;
}
