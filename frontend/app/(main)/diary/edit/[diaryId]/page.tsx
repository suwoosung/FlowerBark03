import DiaryEditor from "@/components/features/diary/DiaryEditor";

interface Props {
  params: { diaryId: string };
}

export default function DiaryEditPage({ params }: Props) {
  return <DiaryEditor mode="edit" diaryId={params.diaryId} />;
}