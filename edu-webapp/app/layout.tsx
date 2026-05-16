import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "나만의 교육용 웹앱 만들기",
  description: "Vercel 즉시 배포 가능한 교육용 웹 서비스 템플릿",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900`}>
        {/* 상단 헤더 영역 */}
        <header className="w-full bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="font-bold text-xl text-blue-600 tracking-tight">
              {/* 여기에 로고 컴포넌트를 추가하세요 */}
              보성여중 홍서정
            </div>
            <nav className="hidden sm:flex space-x-6 text-sm font-medium text-slate-600">
              {/* 여기에 네비게이션 링크를 추가하세요 */}
              <a href="#" className="hover:text-blue-600 transition-colors">홈</a>
              <a href="#" className="hover:text-blue-600 transition-colors">클래스</a>
              <a href="#" className="hover:text-blue-600 transition-colors">마이페이지</a>
            </nav>
          </div>
        </header>

        {/* 메인 콘텐츠 영역 */}
        <main className="flex-grow w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center">
          {children}
        </main>

        {/* 하단 푸터 영역 */}
        <footer className="w-full bg-slate-100 py-6 border-t border-slate-200 mt-auto">
          <div className="max-w-5xl mx-auto px-4 text-center text-sm text-slate-500">
            {/* 여기에 푸터 링크나 추가 정보를 입력하세요 */}
            <p>© {new Date().getFullYear()} 보성여중 홍서정. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
