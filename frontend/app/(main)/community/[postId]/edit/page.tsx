import PostEditor from "@/components/features/community/PostEditor";

interface Props {
  params: { postId: string };
}

export default function PostEditPage({ params }: Props) {
  return <PostEditor mode="edit" postId={params.postId} />;
}