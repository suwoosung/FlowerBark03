import DiaryDetail from "@/components/features/diary/DiaryDetail";

interface Props {
<<<<<<< HEAD
  params: { diaryId: string };
}

export default function DiaryDetailPage({ params }: Props) {
  // diaryId를 props로 전달하여 상세 내용을 렌더링합니다.
  return <DiaryDetail diaryId={params.diaryId} />;
}
=======
  params: Promise<{ diaryId: string }>;
}

export default async function DiaryDetailPage({ params }: Props) {
  const { diaryId } = await params;

  return <DiaryDetail diaryId={diaryId} />;
}
>>>>>>> origin/hmh
