import type { Metadata } from "next";
import { getPosts } from "../../lib/postDb";
import { POSTS_PATH } from "../../lib/siteUrl";
import PostsView from "../../components/PostsView";
import { blogConfig } from "../../config/blogConfig";

/// @brief 게시글 목록 페이지의 메타데이터입니다.
export const metadata: Metadata = {
  title: blogConfig.text.navPosts,
  alternates: { canonical: POSTS_PATH },
};

/// @brief 게시글 목록 페이지입니다.
/// @note 서버 컴포넌트로 빌드 시간에 게시글을 읽어 PostsView에 전달합니다.
export default function PostsPage() {
  const posts = getPosts();
  return <PostsView posts={posts} />;
}
