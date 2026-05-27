import clientAxios from "@/lib/clientAxios";

export type BoardType = "1" | "2";
export type SortType = "Relevant" | "Latest" | "Top";

export interface GetPostListParams {
  page: number;
  size?: number;
  sort?: SortType;
  keyword?: string;
  token?: string;
  type?: BoardType;
  lang?: string;
}

// 일본어 감지 함수
const isJapanese = (text: string) =>
  /[\u3040-\u30FF\u4E00-\u9FFF]/.test(text);

const getBoardEndpoint = (type: BoardType = "1") =>
  type === "2" ? "/news" : "/community";

export async function getPostList({
  page,
  size = 10,
  sort = "Latest",
  keyword = "",
  type = "1",
  lang,
}: GetPostListParams) {
  const { data } = await clientAxios.get(getBoardEndpoint(type), {
    params: {
      page,
      size,
      sort,
      ...(keyword ? { keyword } : {}),
      lang: lang ?? (isJapanese(keyword) ? "jp" : "ko"),
    },
  });

  return data;
}

export async function getPostDetail(
  postId: number | string,
  type: BoardType = "1"
) {
  const { data } = await clientAxios.get(
    `${getBoardEndpoint(type)}/${postId}`
  );
  return data;
}

export async function likePost(
  postId: number | string,
  type: BoardType = "1"
) {
  const { data } = await clientAxios.post(
    `${getBoardEndpoint(type)}/${postId}/like`,
    {}
  );
  return data;
}

export async function createPost(
  data: FormData | { title: string; content: string },
  type: BoardType = "1"
) {
  const response = await clientAxios.post(getBoardEndpoint(type), data);
  return response.data;
}

export async function updatePost(
  postId: number | string,
  data: FormData | { title: string; content: string },
  type: BoardType = "1"
) {
  const response = await clientAxios.put(
    `${getBoardEndpoint(type)}/${postId}`,
    data
  );
  return response.data;
}

export async function deletePost(
  postId: number | string,
  type: BoardType = "1"
) {
  const response = await clientAxios.delete(
    `${getBoardEndpoint(type)}/${postId}`
  );
  return response.data;
}

export async function getPostComments(
  postId: number | string,
  type: BoardType = "1"
) {
  const { data } = await clientAxios.get(
    `${getBoardEndpoint(type)}/${postId}/comments`
  );
  return data;
}

export async function createComment(
  postId: number | string,
  data: { commentCont: string },
  type: BoardType = "1"
) {
  const response = await clientAxios.post(
    `${getBoardEndpoint(type)}/${postId}/comments`,
    data
  );
  return response.data;
}

export async function deleteComment(
  commentId: number | string,
  type: BoardType = "1"
) {
  const response = await clientAxios.delete(
    `${getBoardEndpoint(type)}/comments/${commentId}`
  );
  return response.data;
}