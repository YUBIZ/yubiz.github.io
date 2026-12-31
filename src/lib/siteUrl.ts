import { blogConfig } from "../config/blogConfig";

/// @brief 배포된 사이트의 기준 URL입니다.
export const SITE_URL = `https://${blogConfig.author.toLowerCase()}.github.io`;

/// @brief 게시글 목록 페이지의 경로입니다.
export const POSTS_PATH = "/posts/";

/// @brief 게시글 상세 페이지의 경로를 반환합니다.
/// @note GitHub Pages는 끝 슬래시가 없는 경로를 리다이렉트하므로 항상 슬래시로 끝냅니다.
export function getPostPath(InPostId: string): string {
  return `/post/${InPostId.split("/").map(encodeURIComponent).join("/")}/`;
}
