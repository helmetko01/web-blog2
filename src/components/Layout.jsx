import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  Camera,
  Cloud,
  Lock,
  MapPin,
  Menu,
  MessageSquareHeart,
  PlusCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { PROFILE } from '../data/mockData';

const NAV_ITEMS = [
  { to: '/', label: '일기장', icon: BookOpen, end: true },
  { to: '/travel', label: '여행 지도', icon: MapPin },
  { to: '/gallery', label: '사진첩', icon: Camera },
  { to: '/guestbook', label: '방명록', icon: MessageSquareHeart },
  { to: '/about', label: '소개', icon: Sparkles },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAdmin } = useBlog();

  return (
    <div className="min-h-screen flex flex-col">
      {/* 상단 파스텔 헤더 */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF9FF]/85 border-b border-lavender-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-lavender-200 to-sky-200 border border-white shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
              <Cloud className="w-5 h-5 text-lavender-500" />
            </div>
            <div>
              <span className="font-hand text-2xl font-bold text-[#312E49] tracking-tight leading-none block">
                {PROFILE.blogTitle}
              </span>
              <span className="text-[11px] text-[#6E6A86] hidden sm:block">
                Cloud Note Diary
              </span>
            </div>
          </Link>

          {/* 데스크톱 네비게이션 */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/70 px-2 py-1.5 rounded-full border border-lavender-200/70 shadow-xs">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-lavender-200/90 to-sky-200/90 text-[#312E49] shadow-xs'
                      : 'text-[#6E6A86] hover:text-[#312E49] hover:bg-lavender-50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* 관리 모드 & 모바일 메뉴 버튼 */}
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-lavender-400 to-sky-400 text-white shadow-sm hover:opacity-95 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">카드 추가 (관리)</span>
                <span className="sm:hidden">관리</span>
              </Link>
            ) : (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 text-[#6E6A86] border border-lavender-200 hover:text-[#312E49] hover:bg-lavender-50 transition-all"
                title="관리자 로그인"
              >
                <Lock className="w-3.5 h-3.5 text-lavender-400" />
                <span className="hidden sm:inline">관리 모드</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl bg-white border border-lavender-200 text-[#312E49]"
              aria-label="메뉴 열기"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 모바일 드롭다운 메뉴 */}
        {mobileOpen && (
          <div className="md:hidden border-t border-lavender-200/70 bg-[#FAF9FF] px-4 py-3 space-y-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-lavender-100 to-sky-100 text-[#312E49]'
                      : 'text-[#6E6A86] hover:bg-lavender-50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>

      {/* 푸터 */}
      <footer className="border-t border-lavender-200/70 bg-white/60 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6E6A86]">
          <p className="flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5 text-lavender-400" />
            <span>© 2026 {PROFILE.blogTitle} · {PROFILE.nickname}의 일상·여행 스크랩북</span>
          </p>
          <p>작성한 일기와 방명록은 브라우저에 자동 저장됩니다.</p>
        </div>
      </footer>
    </div>
  );
}
