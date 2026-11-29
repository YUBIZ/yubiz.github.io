import type { Metadata } from "next";
import Link from "next/link";
import { blogConfig } from "../config/blogConfig";

/// @brief 404 페이지의 메타데이터입니다.
/// @note Next.js 기본 404 페이지는 <title>을 본문에서 렌더링해 빌드마다 위치가 달라지므로,
///       메타데이터로 지정합니다.
export const metadata: Metadata = {
  title: "404",
};

/// @brief 존재하지 않는 경로에 표시되는 페이지입니다.
export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-bold">페이지를 찾을 수 없습니다.</h1>
      <Link href="/posts" className="underline">
        {blogConfig.text.backToPosts}
      </Link>
    </div>
  );
}
