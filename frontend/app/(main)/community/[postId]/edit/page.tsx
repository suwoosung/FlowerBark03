import PostEditor from "@/components/features/community/PostEditor";

interface Props {
  params: Promise<{ postId: string }>;
}

export default async function PostEditPage({ params }: Props) {
  const { postId } = await params;

  return <PostEditor mode="edit" postId={postId} />;
}