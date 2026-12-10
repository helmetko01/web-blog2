import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, MapPin, Plane } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { TRAVEL_REGIONS } from '../data/mockData';

export default function TravelMapPage() {
  const { posts } = useBlog();
  const [selectedRegionId, setSelectedRegionId] = useState(TRAVEL_REGIONS[0].id);

  const selectedRegion =
    TRAVEL_REGIONS.find((r) => r.id === selectedRegionId) || TRAVEL_REGIONS[0];

  const regionPosts = posts.filter(
    (p) =>
      p.regionId === selectedRegion.id ||
      selectedRegion.postIds.includes(p.id)
  );

  return (
    <div className="space-y-8">
      {/* 페이지 헤더 */}
      <section className="diary-card washi-tape washi-tape-sky rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-sky-50/80 via-white to-lavender-50/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 bg-sky-100 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>SCRAPBOOK TRAVEL MAP</span>
            </div>
            <h1 className="font-hand text-3xl sm:text-4xl font-bold text-[#312E49]">
              발자국이 머문 여행 지도 ✈️
            </h1>
            <p className="text-sm text-[#6E6A86]">
              지도 위의 파스텔 핀을 눌러 그곳에서 기록한 여행 일기를 꺼내어 보세요.
            </p>
          </div>
          <div className="bg-white/90 border border-lavender-200 rounded-2xl px-4 py-3 text-center shrink-0">
            <span className="text-xs text-[#6E6A86] block">기록된 여행지</span>
            <span className="font-hand text-2xl font-bold text-lavender-500">
              {TRAVEL_REGIONS.length}곳
            </span>
          </div>
        </div>
      </section>

      {/* 인터랙티브 SVG 스크랩북 지도 + 선택 지역 상세 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 좌측: 커스텀 SVG 스크랩북 지도 */}
        <div className="lg:col-span-7 diary-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#6E6A86]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#312E49]">
              <Plane className="w-4 h-4 text-sky-400" />
              동아시아 & 국내 여행 스크랩 보드
            </span>
            <span>핀을 클릭해 보세요</span>
          </div>

          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-sky-200/80 bg-gradient-to-br from-[#EAF6FF] via-[#F4F1FF] to-[#E6F4FE]">
            {/* 파스텔 지형 & 구름 SVG 배경 */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full absolute inset-0"
            >
              {/* 장식용 등고선/파도 */}
              <circle cx="18" cy="20" r="14" fill="#FFFFFF" fillOpacity="0.45" />
              <circle cx="85" cy="82" r="16" fill="#FFFFFF" fillOpacity="0.4" />
              <path
                d="M 28 18 Q 38 14 48 22 T 46 48 Q 39 58 31 46 Z"
                fill="#DDD6FE"
                fillOpacity="0.55"
                stroke="#C4B5FD"
                strokeWidth="0.6"
              />
              {/* 제주도 실루엣 */}
              <ellipse
                cx="34"
                cy="78"
                rx="6"
                ry="3.5"
                fill="#BAE6FD"
                fillOpacity="0.7"
                stroke="#7DD3FC"
                strokeWidth="0.6"
              />
              {/* 일본 열도 실루엣 */}
              <path
                d="M 73 42 Q 84 44 86 58 Q 81 66 72 62 Q 70 50 73 42 Z"
                fill="#E0E7FF"
                fillOpacity="0.75"
                stroke="#A5B4FC"
                strokeWidth="0.6"
              />
              {/* 점선 여행 루트 */}
              <path
                d="M 42 28 Q 54 22 64 25 M 42 28 Q 32 54 34 78 M 64 25 Q 76 38 80 56"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="0.65"
                strokeDasharray="1.8 1.5"
                strokeOpacity="0.65"
              />
            </svg>

            {/* 인터랙티브 지역 핀 */}
            {TRAVEL_REGIONS.map((region) => {
              const isSelected = region.id === selectedRegion.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedRegionId(region.id)}
                  style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all z-10 ${
                    isSelected ? 'scale-115 z-20' : 'hover:scale-110'
                  }`}
                >
                  <div
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-gradient-to-r from-lavender-500 to-sky-400 text-white border-white'
                        : 'bg-white/95 text-[#312E49] border-lavender-200 hover:bg-lavender-50'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{region.name.split('·')[1]?.trim() || region.name}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 빠른 지역 선택 칩 */}
          <div className="flex flex-wrap gap-2">
            {TRAVEL_REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRegionId(r.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  r.id === selectedRegion.id
                    ? 'bg-lavender-200 text-[#312E49] border-lavender-300'
                    : 'bg-white text-[#6E6A86] border-lavender-100 hover:bg-lavender-50'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* 우측: 선택된 지역 스탬프 & 연결된 글 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="diary-card rounded-3xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${selectedRegion.stampColor}`}
                >
                  {selectedRegion.country} · {selectedRegion.visitedAt}
                </span>
                <h2 className="font-hand text-3xl font-bold text-[#312E49] mt-1.5">
                  {selectedRegion.name}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-2xl border-2 border-dashed border-lavender-300 bg-lavender-50 flex items-center justify-center text-xl rotate-6">
                🎫
              </div>
            </div>

            <p className="text-sm text-[#6E6A86] leading-relaxed">
              {selectedRegion.summary}
            </p>
          </div>

          {/* 해당 지역 여행 기록 목록 */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#312E49] px-1">
              이곳에서 쓴 일기 ({regionPosts.length})
            </h3>

            {regionPosts.length === 0 ? (
              <div className="diary-card rounded-2xl p-6 text-center text-sm text-[#6E6A86]">
                아직 연결된 일기가 없어요. 새 일기 쓰기에서 이 지역을 연결해 보세요!
              </div>
            ) : (
              regionPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className="diary-card rounded-2xl p-4 flex gap-4 items-center hover:-translate-y-0.5 transition-transform"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-lavender-50"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#6E6A86]">
                      <Calendar className="w-3 h-3 text-lavender-400" />
                      {post.date}
                    </span>
                    <h4 className="font-serif-kr font-bold text-sm text-[#312E49] line-clamp-1">
                      {post.title}
                    </h4>
                    <p className="text-xs text-[#6E6A86] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
