import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Trash2,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { MOOD_STICKERS, WEATHER_OPTIONS } from '../data/mockData';

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, likedIds, toggleLike, addComment, deletePost, isAdmin } =
    useBlog();

  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="diary-card rounded-3xl p-12 text-center space-y-4">
        <p className="text-3xl">📄</p>
        <h1 className="font-hand text-3xl text-[#312E49]">
          일기를 찾을 수 없어요
        </h1>
        <p className="text-sm text-[#6E6A86]">
          삭제되었거나 주소가 잘못된 페이지입니다.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-lavender-100 text-lavender-500 text-sm font-medium hover:bg-lavender-200"
        >
          <ArrowLeft className="w-4 h-4" />
          일기장으로 돌아가기
        </Link>
      </div>
    );
  }

  const isLiked = likedIds.includes(post.id);
  const mood = MOOD_STICKERS.find((m) => m.id === post.mood) || MOOD_STICKERS[0];
  const weather =
    WEATHER_OPTIONS.find((w) => w.id === post.weather) || WEATHER_OPTIONS[0];

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, {
      id: `c-${Date.now()}`,
      author: author.trim() || '익명의 구름',
      text: commentText.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setCommentText('');
  };

  const handleDelete = () => {
    deletePost(post.id);
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* 상단 뒤로가기 */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#6E6A86] hover:text-[#312E49] bg-white/80 px-3.5 py-1.5 rounded-full border border-lavender-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>일기장 목록으로</span>
        </Link>

        {isAdmin &&
          (!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1 text-xs text-[#6E6A86] hover:text-rose-500 px-3 py-1.5 rounded-full hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>이 글 삭제</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              <span className="text-xs text-rose-600">정말 삭제할까요?</span>
              <button
                type="button"
                onClick={handleDelete}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                삭제
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="text-xs text-[#6E6A86] hover:underline"
              >
                취소
              </button>
            </div>
          ))}
      </div>

      {/* 다이어리 본문 카드 */}
      <article className="diary-card washi-tape rounded-3xl overflow-hidden">
        <div className="h-60 sm:h-72 bg-lavender-50 relative overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#312E49] border border-lavender-200 shadow-xs">
              {post.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-white/95 text-[#312E49] border border-sky-200 shadow-xs">
              {mood.emoji} {mood.label} · {weather.emoji} {weather.label}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          <header className="space-y-3 border-b border-lavender-100 pb-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#6E6A86]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-lavender-400" />
                {post.date}
              </span>
              {post.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-400" />
                  {post.location}
                </span>
              )}
            </div>

            <h1 className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#312E49] leading-snug">
              {post.title}
            </h1>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-xs bg-lavender-50 text-[#6E6A86] border border-lavender-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* 줄선 노트 본문 */}
          <div className="lined-paper py-2 text-[#312E49] text-[15.5px] whitespace-pre-line">
            {post.content}
          </div>

          {/* 하트 스티커 공감 영역 */}
          <div className="pt-6 border-t border-lavender-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                isLiked
                  ? 'bg-pink-50 text-pink-500 border-pink-200 shadow-xs'
                  : 'bg-white text-[#6E6A86] border-lavender-200 hover:bg-lavender-50'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isLiked ? 'fill-pink-400 text-pink-400' : ''}`}
              />
              <span>공감 스티커 {post.likes}</span>
            </button>

            <span className="inline-flex items-center gap-1.5 text-sm text-[#6E6A86]">
              <MessageCircle className="w-4 h-4 text-sky-400" />
              댓글 {(post.comments || []).length}개
            </span>
          </div>
        </div>
      </article>

      {/* 댓글 섹션 */}
      <section className="diary-card rounded-3xl p-6 sm:p-8 space-y-6">
        <h2 className="font-hand text-2xl font-bold text-[#312E49]">
          조각 댓글 남기기 ✉️
        </h2>

        <form onSubmit={handleCommentSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="닉네임 (미입력 시 '익명의 구름')"
              className="sm:w-48 px-4 py-2.5 rounded-2xl bg-lavender-50/50 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="따뜻한 한 마디를 남겨주세요..."
              className="flex-1 px-4 py-2.5 rounded-2xl bg-lavender-50/50 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-lavender-400 to-sky-400 text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <Send className="w-4 h-4" />
              <span>등록</span>
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {(post.comments || []).length === 0 ? (
            <p className="text-sm text-[#6E6A86] text-center py-4">
              아직 댓글이 없어요. 첫 번째 발자국을 남겨보세요!
            </p>
          ) : (
            post.comments.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-gradient-to-r from-lavender-50/70 to-sky-50/60 border border-lavender-100 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#312E49]">{c.author}</span>
                  <span className="text-[#6E6A86]">{c.createdAt}</span>
                </div>
                <p className="text-sm text-[#312E49]">{c.text}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
