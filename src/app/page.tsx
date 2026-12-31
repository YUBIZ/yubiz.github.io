import type { Metadata } from "next";
import { getPosts } from "../lib/postDb";
import HomeView from "../components/HomeView";

/// @brief 홈 페이지의 메타데이터입니다.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/// @brief 블로그 홈 페이지입니다.
/// @note 서버 컴포넌트로 빌드 시간에 게시글을 읽어 HomeView에 전달합니다.
export default function Home() {
  const posts = getPosts();
  return <HomeView posts={posts} />;
}
