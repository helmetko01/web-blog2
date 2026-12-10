import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, PenLine, Sparkles } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import {
  CATEGORIES,
  createPastelIllustration,
  MOOD_STICKERS,
  TRAVEL_REGIONS,
  WEATHER_OPTIONS,
} from '../data/mockData';

const WRITE_CATEGORIES = CATEGORIES.filter((c) => c !== '전체');

export default function WritePostPage() {
  const navigate = useNavigate();
  const { addPost } = useBlog();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('일상');
  const [location, setLocation] = useState('');
  const [regionId, setRegionId] = useState('');
  const [mood, setMood] = useState('happy');
  const [weather, setWeather] = useState('sunny');
  const [coverUrl, setCoverUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('제목과 일기 본문을 모두 입력해 주세요.');
      return;
    }

    const newId = `post-${Date.now()}`;
    const trimmedContent = content.trim();
    const excerpt =
      trimmedContent.replace(/\s+/g, ' ').slice(0, 95) +
      (trimmedContent.length > 95 ? '...' : '');

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const newPost = {
      id: newId,
      title: title.trim(),
      excerpt,
      content: trimmedContent,
      category,
      date: new Date().toISOString().slice(0, 10),
      mood,
      weather,
      location: location.trim() || '어느 고요한 오후',
      regionId: regionId || null,
      tags: tags.length > 0 ? tags : [category, '다이어리'],
      coverImage:
        coverUrl.trim() ||
        createPastelIllustration(title.trim(), '#C4B5FD', '#BAE6FD'),
      likes: 0,
      comments: [],
    };

    addPost(newPost);
    navigate(`/post/${newId}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm text-[#6E6A86] hover:text-[#312E49] bg-white/80 px-3.5 py-1.5 rounded-full border border-lavender-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>돌아가기</span>
      </button>

      <div className="diary-card washi-tape rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-lavender-100 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-lavender-200 to-sky-200 flex items-center justify-center">
            <PenLine className="w-5 h-5 text-lavender-500" />
          </div>
          <div>
            <h1 className="font-hand text-3xl font-bold text-[#312E49]">
              오늘의 새 일기 쓰기
            </h1>
            <p className="text-xs text-[#6E6A86]">
              작성한 일기는 브라우저에 자동 저장되며 언제든 열람할 수 있어요.
            </p>
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 제목 */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#312E49]">
              제목 *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="오늘 기록하고 싶은 순간의 제목을 적어주세요"
              className="w-full px-4 py-3 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-[#312E49] focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
          </div>

          {/* 카테고리 & 장소 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                카테고리
              </label>
              <div className="flex flex-wrap gap-2">
                {WRITE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      category === cat
                        ? 'bg-gradient-to-r from-lavender-400 to-sky-400 text-white border-transparent'
                        : 'bg-white text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                장소 / 여행지
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="예: 서울 서촌, 제주 애월"
                className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
              />
            </div>
          </div>

          {/* 기분 스티커 & 날씨 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                오늘의 기분 스티커
              </label>
              <div className="flex flex-wrap gap-1.5">
                {MOOD_STICKERS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs border transition-all ${
                      mood === m.id
                        ? 'bg-lavender-100 border-lavender-400 text-[#312E49] font-semibold'
                        : 'bg-white border-lavender-100 text-[#6E6A86] hover:bg-lavender-50'
                    }`}
                  >
                    {m.emoji} {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                오늘의 날씨
              </label>
              <div className="flex flex-wrap gap-1.5">
                {WEATHER_OPTIONS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeather(w.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs border transition-all ${
                      weather === w.id
                        ? 'bg-sky-100 border-sky-400 text-[#312E49] font-semibold'
                        : 'bg-white border-sky-100 text-[#6E6A86] hover:bg-sky-50'
                    }`}
                  >
                    {w.emoji} {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 여행 지도 연결 & 태그 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                여행 지도 핀 연결 (선택)
              </label>
              <select
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm text-[#312E49] focus:outline-none focus:ring-2 focus:ring-lavender-300"
              >
                <option value="">연결 안 함</option>
                {TRAVEL_REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                태그 (쉼표로 구분)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="예: 카페, 산책, 필름카메라"
                className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
              />
            </div>
          </div>

          {/* 커버 이미지 URL */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-[#312E49]">
              <ImageIcon className="w-4 h-4 text-sky-400" />
              <span>커버 사진 URL (비워두면 파스텔 일러스트가 자동 생성됩니다)</span>
            </label>
            <input
              type="url"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
          </div>

          {/* 본문 */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#312E49]">
              일기 본문 *
            </label>
            <textarea
              rows={9}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="오늘의 이야기, 느꼈던 감정, 기억하고 싶은 장면을 자유롭게 적어보세요..."
              className="w-full px-4 py-3 rounded-2xl bg-lavender-50/30 border border-lavender-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-lavender-300 resize-y"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-2.5 rounded-full text-sm text-[#6E6A86] bg-white border border-lavender-200 hover:bg-lavender-50"
            >
              취소
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-lavender-400 to-sky-400 text-white shadow-sm hover:opacity-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>일기 발행하기</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
