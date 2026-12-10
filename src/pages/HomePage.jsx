import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Heart,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import {
  CATEGORIES,
  MOOD_STICKERS,
  PROFILE,
  WEATHER_OPTIONS,
} from '../data/mockData';

export default function HomePage() {
  const { posts, likedIds, toggleLike } = useBlog();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [selectedTag, setSelectedTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const allTags = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).slice(0, 12);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCategory =
        selectedCategory === '전체' || post.category === selectedCategory;
      const matchTag = !selectedTag || (post.tags || []).includes(selectedTag);
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        (post.location || '').toLowerCase().includes(q);
      return matchCategory && matchTag && matchQuery;
    });
  }, [posts, selectedCategory, selectedTag, searchQuery]);

  const getMoodEmoji = (id) =>
    MOOD_STICKERS.find((m) => m.id === id)?.emoji || '☁️';
  const getWeatherEmoji = (id) =>
    WEATHER_OPTIONS.find((w) => w.id === id)?.emoji || '☀️';

  return (
    <div className="space-y-8">
      {/* 주인장 다이어리 히어로 카드 */}
      <section className="diary-card washi-tape rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-lavender-50/70 to-sky-50/80">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-lavender-200 to-sky-200 border-2 border-white shadow-sm flex items-center justify-center shrink-0 text-3xl">
              ☁️
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-lavender-100 text-lavender-500 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{PROFILE.nickname}의 스크랩북</span>
              </div>
              <h1 className="font-hand text-3xl sm:text-4xl font-bold text-[#312E49]">
                오늘의 구름 한 조각, 나의 작은 기록들
              </h1>
              <p className="text-sm text-[#6E6A86] max-w-2xl leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>
          </div>

          {/* 오늘의 다이어리 위젯 */}
          <div className="w-full md:w-auto flex sm:flex-row md:flex-col gap-2.5 shrink-0">
            <div className="flex-1 bg-white/90 border border-lavender-200 rounded-2xl px-4 py-2.5 text-xs">
              <span className="text-[#6E6A86] block">오늘의 기분</span>
              <span className="font-semibold text-[#312E49] text-sm">
                {PROFILE.todayMood}
              </span>
            </div>
            <div className="flex-1 bg-white/90 border border-sky-200 rounded-2xl px-4 py-2.5 text-xs">
              <span className="text-[#6E6A86] block">날씨 · 기록</span>
              <span className="font-semibold text-[#312E49] text-sm">
                {PROFILE.todayWeather} · 글 {posts.length}편
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 필터 및 검색 바 */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* 카테고리 탭 */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-lavender-400 to-sky-400 text-white border-transparent shadow-sm'
                    : 'bg-white/85 text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* 검색 입력 */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#6E6A86] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목, 내용, 여행지 검색..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/90 border border-lavender-200 text-sm text-[#312E49] placeholder:text-[#9893B0] focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
          </div>
        </div>

        {/* 인기 태그 */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs text-[#6E6A86] mr-1">
              <Tag className="w-3.5 h-3.5 text-lavender-400" />
              태그:
            </span>
            {selectedTag && (
              <button
                type="button"
                onClick={() => setSelectedTag('')}
                className="px-2.5 py-0.5 rounded-full text-xs bg-sky-100 text-sky-500 border border-sky-200 hover:bg-sky-200/60"
              >
                #{selectedTag} ×
              </button>
            )}
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                className={`px-2.5 py-0.5 rounded-full text-xs transition-colors border ${
                  selectedTag === tag
                    ? 'bg-lavender-200 text-[#312E49] border-lavender-300 font-medium'
                    : 'bg-white/75 text-[#6E6A86] border-lavender-100 hover:bg-lavender-50'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 게시글 스크랩북 카드 그리드 */}
      {filteredPosts.length === 0 ? (
        <div className="diary-card rounded-3xl p-12 text-center space-y-3">
          <p className="text-3xl">🫧</p>
          <p className="font-hand text-2xl text-[#312E49]">
            조건에 맞는 일기를 찾지 못했어요
          </p>
          <p className="text-sm text-[#6E6A86]">
            검색어나 카테고리 필터를 초기화하거나 새 일기를 작성해 보세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('전체');
              setSelectedTag('');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 rounded-full bg-lavender-100 text-lavender-500 text-sm font-medium hover:bg-lavender-200"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
          {filteredPosts.map((post, idx) => {
            const isLiked = likedIds.includes(post.id);
            const tapeClass = idx % 2 === 0 ? 'washi-tape' : 'washi-tape washi-tape-sky';
            return (
              <article
                key={post.id}
                className={`diary-card ${tapeClass} rounded-2xl flex flex-col overflow-hidden hover:-translate-y-1 transition-transform duration-200`}
              >
                <Link to={`/post/${post.id}`} className="block overflow-hidden">
                  <div className="relative h-44 bg-lavender-50 overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/90 text-[#312E49] border border-lavender-200 shadow-xs">
                      {post.category}
                    </span>
                    <span
                      className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs bg-white/90 border border-sky-200"
                      title="기분과 날씨"
                    >
                      {getMoodEmoji(post.mood)} {getWeatherEmoji(post.weather)}
                    </span>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs text-[#6E6A86]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-lavender-400" />
                        {post.date}
                      </span>
                      {post.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-sky-400" />
                          {post.location}
                        </span>
                      )}
                    </div>

                    <Link to={`/post/${post.id}`} className="block group">
                      <h2 className="font-serif-kr text-lg font-bold text-[#312E49] group-hover:text-lavender-500 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-[#6E6A86] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-lavender-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {(post.tags || []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-lavender-50 text-[#6E6A86]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#6E6A86]">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full transition-colors ${
                          isLiked
                            ? 'bg-pink-50 text-pink-500 font-semibold'
                            : 'hover:bg-lavender-50'
                        }`}
                        aria-label="좋아요"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isLiked ? 'fill-pink-400 text-pink-400' : ''
                          }`}
                        />
                        <span>{post.likes}</span>
                      </button>

                      <Link
                        to={`/post/${post.id}`}
                        className="inline-flex items-center gap-1 hover:text-[#312E49]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-sky-400" />
                        <span>{(post.comments || []).length}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
