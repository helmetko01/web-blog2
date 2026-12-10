import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Heart, Sparkles } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { PROFILE, TRAVEL_REGIONS } from '../data/mockData';

export default function AboutPage() {
  const { posts, photos, guestbook } = useBlog();
  const [bucketList, setBucketList] = useState(PROFILE.bucketList);

  const toggleBucket = (id) => {
    setBucketList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* 프로필 소개 카드 */}
      <section className="diary-card washi-tape rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-lavender-50/80 via-white to-sky-50/80">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-lavender-200 to-sky-200 border-2 border-white shadow-md flex items-center justify-center text-4xl shrink-0">
            ☁️
          </div>
          <div className="space-y-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-lavender-500 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT ME</span>
            </div>
            <h1 className="font-hand text-4xl font-bold text-[#312E49]">
              안녕하세요, {PROFILE.nickname}입니다
            </h1>
            <p className="text-sm sm:text-base text-[#6E6A86] leading-relaxed">
              {PROFILE.bio}
            </p>
          </div>
        </div>

        {/* 블로그 기록 요약 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-lavender-100">
          <div className="bg-white/90 rounded-2xl p-4 text-center border border-lavender-100">
            <span className="text-xs text-[#6E6A86] block">작성한 일기</span>
            <span className="font-hand text-2xl font-bold text-lavender-500">
              {posts.length}편
            </span>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 text-center border border-sky-100">
            <span className="text-xs text-[#6E6A86] block">다녀온 여행지</span>
            <span className="font-hand text-2xl font-bold text-sky-500">
              {TRAVEL_REGIONS.length}곳
            </span>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 text-center border border-lavender-100">
            <span className="text-xs text-[#6E6A86] block">폴라로이드</span>
            <span className="font-hand text-2xl font-bold text-lavender-500">
              {photos.length}장
            </span>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 text-center border border-sky-100">
            <span className="text-xs text-[#6E6A86] block">방명록 메모</span>
            <span className="font-hand text-2xl font-bold text-sky-500">
              {guestbook.length}개
            </span>
          </div>
        </div>
      </section>

      {/* 취향 키워드 & 버킷리스트 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="diary-card rounded-3xl p-6 space-y-4">
          <h2 className="font-hand text-2xl font-bold text-[#312E49] flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-400 fill-pink-300" />
            <span>좋아하는 것들</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {PROFILE.favoriteThings.map((thing) => (
              <span
                key={thing}
                className="px-3.5 py-1.5 rounded-full text-sm bg-gradient-to-r from-lavender-50 to-sky-50 text-[#312E49] border border-lavender-200"
              >
                ✨ {thing}
              </span>
            ))}
          </div>
        </section>

        <section className="diary-card rounded-3xl p-6 space-y-4">
          <h2 className="font-hand text-2xl font-bold text-[#312E49]">
            소소한 버킷리스트 📝
          </h2>
          <ul className="space-y-2.5">
            {bucketList.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleBucket(item.id)}
                  className="w-full flex items-center gap-2.5 text-left text-sm p-2 rounded-xl hover:bg-lavender-50/70 transition-colors"
                >
                  {item.done ? (
                    <CheckCircle2 className="w-4 h-4 text-lavender-500 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-sky-400 shrink-0" />
                  )}
                  <span
                    className={
                      item.done
                        ? 'line-through text-[#6E6A86]'
                        : 'text-[#312E49]'
                    }
                  >
                    {item.text}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 방명록 이동 배너 */}
      <section className="diary-card rounded-3xl p-6 text-center space-y-3 bg-gradient-to-r from-lavender-100/60 to-sky-100/60">
        <p className="font-hand text-2xl text-[#312E49]">
          구름 노트에 들러주셔서 감사해요!
        </p>
        <p className="text-sm text-[#6E6A86]">
          방명록에 따뜻한 인사 한 줄 남겨주시면 큰 힘이 됩니다.
        </p>
        <Link
          to="/guestbook"
          className="inline-block px-5 py-2.5 rounded-full bg-gradient-to-r from-lavender-400 to-sky-400 text-white text-sm font-semibold shadow-sm hover:opacity-95"
        >
          방명록 남기러 가기 →
        </Link>
      </section>
    </div>
  );
}
