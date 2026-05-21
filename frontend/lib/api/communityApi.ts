import clientAxios from "@/lib/clientAxios";

export type BoardType = "1" | "2";
export type SortType = "Relevant" | "Latest" | "Top";

// ✅ lang 파라미터 추가
export interface GetPostListParams {
  page: number;
  size?: number;
  sort?: SortType;
  keyword?: string;
  token?: string;
  type?: BoardType;
  lang?: string;
}

// ✅ 일본어 감지 함수
const isJapanese = (text: string) => /[\u3040-\u30FF]/.test(text);

const getBoardEndpoint = (type: BoardType = "1") =>
  type === "2" ? "/news" : "/community";

const authHeaders = (token?: string) =>
  token ? { Authorization: `Bearer ${token}` } : undefined;

export async function getPostList({
  page,
  size = 10,
  sort = "Latest",
  keyword = "",
  token,
  type = "1",
  lang,  // ✅ 추가
}: GetPostListParams) {
  const { data } = await clientAxios.get(getBoardEndpoint(type), {
    params: {
      page,
      size,
      sort,
      ...(keyword ? { keyword } : {}),
      lang: lang ?? (isJapanese(keyword) ? "jp" : "ko"), // ✅ 일본어 자동 감지
    },
    headers: authHeaders(token),
  });

  return data;
}

export async function getPostDetail(postId: number | string, type: BoardType = "1") {
  const { data } = await clientAxios.get(`${getBoardEndpoint(type)}/${postId}`);
  return data;
}

export async function likePost(
  postId: number | string,
  token?: string,
  type: BoardType = "1"
) {
  const { data } = await clientAxios.post(
    `${getBoardEndpoint(type)}/${postId}/like`,
    {},
    { headers: authHeaders(token) }
  );

  return data;
}

export async function createPost(
  data: FormData | { title: string; content: string },
  token?: string,
  type: BoardType = "1"
) {
  const response = await clientAxios.post(getBoardEndpoint(type), data, {
    headers: authHeaders(token),
  });

  return response.data;
}

export async function updatePost(
  postId: number | string,
  data: FormData | { title: string; content: string },
  token?: string,
  type: BoardType = "1"
) {
  const response = await clientAxios.put(`${getBoardEndpoint(type)}/${postId}`, data, {
    headers: authHeaders(token),
  });

  return response.data;
}

export async function deletePost(
  postId: number | string,
  token?: string,
  type: BoardType = "1"
) {
  const response = await clientAxios.delete(`${getBoardEndpoint(type)}/${postId}`, {
    headers: authHeaders(token),
  });

  return response.data;
}

export async function getPostComments(postId: number | string, type: BoardType = "1") {
  const { data } = await clientAxios.get(`${getBoardEndpoint(type)}/${postId}/comments`);
  return data;
}

export async function createComment(
  postId: number | string,
  data: { commentCont: string },
  token?: string,
  type: BoardType = "1"
) {
  const response = await clientAxios.post(
    `${getBoardEndpoint(type)}/${postId}/comments`,
    data,
    { headers: authHeaders(token) }
  );

  return response.data;
}