import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Image as ImageIcon,
  KeyRound,
  Lock,
  LogOut,
  PenLine,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import {
  CATEGORIES,
  createPastelIllustration,
  MOOD_STICKERS,
  TRAVEL_REGIONS,
  WEATHER_OPTIONS,
} from '../data/mockData';

const WRITE_CATEGORIES = CATEGORIES.filter((c) => c !== '전체');

export default function AdminPage() {
  const navigate = useNavigate();
  const {
    posts,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    updateAdminPassword,
    addPost,
    deletePost,
    addPhoto,
  } = useBlog();

  // 로그인 상태
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // 관리 모드 탭 ('post' | 'photo' | 'manage')
  const [activeTab, setActiveTab] = useState('post');

  // 일기 카드 추가 폼
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('일상');
  const [location, setLocation] = useState('');
  const [regionId, setRegionId] = useState('');
  const [mood, setMood] = useState('happy');
  const [weather, setWeather] = useState('sunny');
  const [coverUrl, setCoverUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [content, setContent] = useState('');
  const [postError, setPostError] = useState('');

  // 폴라로이드 카드 추가 폼
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoNotice, setPhotoNotice] = useState('');

  // 비밀번호 변경 폼
  const [newPassword, setNewPassword] = useState('');
  const [pwNotice, setPwNotice] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const ok = await loginAdmin(password);
    if (!ok) {
      setLoginError('비밀번호가 일치하지 않습니다.');
      return;
    }
    setPassword('');
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setPostError('제목과 일기 본문을 모두 입력해 주세요.');
      return;
    }
    setPostError('');

    const newId = `post-${Date.now()}`;
    const trimmedContent = content.trim();
    const excerpt =
      trimmedContent.replace(/\s+/g, ' ').slice(0, 95) +
      (trimmedContent.length > 95 ? '...' : '');

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    addPost({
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
    });

    navigate(`/post/${newId}`);
  };

  const handleAddPhoto = (e) => {
    e.preventDefault();
    if (!photoTitle.trim()) return;
    const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];
    const tilt = tilts[Math.floor(Math.random() * tilts.length)];
    addPhoto({
      id: `photo-${Date.now()}`,
      title: photoTitle.trim(),
      location: photoLocation.trim() || '어느 멋진 날',
      date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      caption: photoCaption.trim() || '소중한 필름 한 컷',
      tilt,
      image:
        photoUrl.trim() ||
        createPastelIllustration(photoTitle.trim(), '#BAE6FD', '#DDD6FE'),
    });
    setPhotoTitle('');
    setPhotoLocation('');
    setPhotoCaption('');
    setPhotoUrl('');
    setPhotoNotice('폴라로이드 카드가 사진첩에 추가되었습니다!');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.trim().length < 4) {
      setPwNotice('비밀번호는 4자 이상 입력해 주세요.');
      return;
    }
    await updateAdminPassword(newPassword.trim());
    setNewPassword('');
    setPwNotice('관리자 비밀번호가 변경되었습니다.');
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-8">
        <div className="diary-card washi-tape rounded-3xl p-8 space-y-6 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-lavender-200 to-sky-200 flex items-center justify-center shadow-xs">
            <Lock className="w-7 h-7 text-lavender-500" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-hand text-3xl font-bold text-[#312E49]">
              관리자 모드 로그인
            </h1>
            <p className="text-sm text-[#6E6A86]">
              카드 추가 및 블로그 관리는 본인 인증 후 이용할 수 있습니다.
            </p>
          </div>

          {loginError && (
            <div className="px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-600">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3 text-left">
            <label className="block text-xs font-semibold text-[#312E49]">
              관리자 비밀번호
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              autoFocus
              className="w-full px-4 py-3 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-lavender-400 to-sky-400 text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
            >
              관리 모드 들어가기
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 관리 모드 상단 배너 */}
      <section className="diary-card washi-tape rounded-3xl p-6 bg-gradient-to-r from-lavender-50 via-white to-sky-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-lavender-400 to-sky-400 text-white flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-hand text-3xl font-bold text-[#312E49]">
                관리 모드 · 카드 추가
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                인증됨
              </span>
            </div>
            <p className="text-xs text-[#6E6A86]">
              본인 인증 상태에서만 새 일기 카드와 폴라로이드 카드를 추가하거나 관리할 수 있습니다.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            logoutAdmin();
            navigate('/');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white border border-lavender-200 text-[#6E6A86] hover:text-rose-500 hover:border-rose-200 self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>관리 모드 종료</span>
        </button>
      </section>

      {/* 관리 메뉴 탭 */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('post')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            activeTab === 'post'
              ? 'bg-gradient-to-r from-lavender-400 to-sky-400 text-white border-transparent shadow-sm'
              : 'bg-white text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
          }`}
        >
          <PenLine className="w-4 h-4" />
          <span>일기 카드 추가</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('photo')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            activeTab === 'photo'
              ? 'bg-gradient-to-r from-lavender-400 to-sky-400 text-white border-transparent shadow-sm'
              : 'bg-white text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>폴라로이드 카드 추가</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('manage')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            activeTab === 'manage'
              ? 'bg-gradient-to-r from-lavender-400 to-sky-400 text-white border-transparent shadow-sm'
              : 'bg-white text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>카드 목록 · 보안 설정</span>
        </button>
      </div>

      {/* 탭 1: 일기 카드 추가 */}
      {activeTab === 'post' && (
        <section className="diary-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 border-b border-lavender-100 pb-3">
            <PlusCircle className="w-5 h-5 text-lavender-500" />
            <h2 className="font-hand text-2xl font-bold text-[#312E49]">
              새 일기 카드 만들기
            </h2>
          </div>

          {postError && (
            <div className="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-600">
              {postError}
            </div>
          )}

          <form onSubmit={handleAddPost} className="space-y-5">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#312E49]">
                  기분 스티커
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
                  날씨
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

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-[#312E49]">
                <ImageIcon className="w-4 h-4 text-sky-400" />
                <span>커버 이미지 URL (미입력 시 파스텔 일러스트 자동 생성)</span>
              </label>
              <input
                type="url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#312E49]">
                일기 본문 *
              </label>
              <textarea
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="오늘의 이야기, 느꼈던 감정, 기억하고 싶은 장면을 자유롭게 적어보세요..."
                className="w-full px-4 py-3 rounded-2xl bg-lavender-50/30 border border-lavender-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-lavender-300 resize-y"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-lavender-400 to-sky-400 text-white shadow-sm hover:opacity-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>카드 발행하기</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* 탭 2: 폴라로이드 카드 추가 */}
      {activeTab === 'photo' && (
        <section className="diary-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 border-b border-lavender-100 pb-3">
            <Camera className="w-5 h-5 text-sky-400" />
            <h2 className="font-hand text-2xl font-bold text-[#312E49]">
              새 폴라로이드 카드 추가
            </h2>
          </div>

          {photoNotice && (
            <div className="px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {photoNotice}
              </span>
              <Link to="/gallery" className="text-xs font-semibold underline">
                사진첩 보기 →
              </Link>
            </div>
          )}

          <form onSubmit={handleAddPhoto} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={photoTitle}
              onChange={(e) => setPhotoTitle(e.target.value)}
              placeholder="사진 제목 *"
              required
              className="px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="text"
              value={photoLocation}
              onChange={(e) => setPhotoLocation(e.target.value)}
              placeholder="촬영 장소 (예: 서울 한강공원)"
              className="px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="text"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              placeholder="사진 아래 손글씨 메모"
              className="px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="이미지 URL (선택)"
              className="px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-lavender-400 to-sky-400 text-white shadow-sm hover:opacity-95"
              >
                폴라로이드 추가하기
              </button>
            </div>
          </form>
        </section>
      )}

      {/* 탭 3: 카드 목록 및 보안 설정 */}
      {activeTab === 'manage' && (
        <div className="space-y-6">
          <section className="diary-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-hand text-2xl font-bold text-[#312E49]">
              등록된 일기 카드 ({posts.length})
            </h2>
            <div className="divide-y divide-lavender-100">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <Link
                      to={`/post/${post.id}`}
                      className="font-medium text-sm text-[#312E49] hover:text-lavender-500 line-clamp-1"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-[#6E6A86]">
                      {post.category} · {post.date} · {post.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePost(post.id)}
                    className="p-2 rounded-full text-[#6E6A86] hover:text-rose-500 hover:bg-rose-50 shrink-0"
                    aria-label="일기 카드 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="diary-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-hand text-2xl font-bold text-[#312E49]">
              관리자 비밀번호 변경
            </h2>
            {pwNotice && (
              <p className="text-xs text-lavender-500 font-medium">{pwNotice}</p>
            )}
            <form onSubmit={handleChangePassword} className="flex flex-col sm:flex-row gap-3">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="새 비밀번호 (4자 이상)"
                className="flex-1 px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-2xl bg-lavender-500 text-white text-sm font-semibold hover:bg-lavender-400"
              >
                비밀번호 저장
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
