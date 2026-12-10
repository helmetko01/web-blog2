import { useState } from 'react';
import { MessageSquareHeart, Send, Trash2 } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

const STICKERS = ['🌸', '☁️', '📷', '🍵', '✨', '🦋'];

const NOTE_COLORS = [
  { id: 'lavender', label: '라벤더', className: 'bg-lavender-100 border-lavender-200' },
  { id: 'sky', label: '스카이', className: 'bg-sky-100 border-sky-200' },
  { id: 'cream', label: '크림', className: 'bg-[#FFF7E8] border-[#FDE2B8]' },
  { id: 'mint', label: '민트', className: 'bg-[#E9FBF3] border-[#BDEFD9]' },
];

export default function GuestbookPage() {
  const { guestbook, addGuestbookEntry, deleteGuestbookEntry, isAdmin } =
    useBlog();
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [sticker, setSticker] = useState(STICKERS[0]);
  const [noteColor, setNoteColor] = useState(NOTE_COLORS[0].className);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    addGuestbookEntry({
      id: `gb-${Date.now()}`,
      author: author.trim() || '지나가는 구름',
      sticker,
      noteColor,
      message: message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setMessage('');
  };

  return (
    <div className="space-y-8">
      {/* 헤더 */}
      <section className="diary-card washi-tape washi-tape-sky rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-sky-50/80 via-white to-lavender-50/80">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 bg-sky-100 px-3 py-1 rounded-full">
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span>GUESTBOOK MEMO BOARD</span>
          </div>
          <h1 className="font-hand text-3xl sm:text-4xl font-bold text-[#312E49]">
            포스트잇 방명록 💌
          </h1>
          <p className="text-sm text-[#6E6A86]">
            잠시 들렀다 가는 길에 따뜻한 안부나 짧은 메모 한 장 붙여주세요.
          </p>
        </div>
      </section>

      {/* 메모 작성 카드 */}
      <section className="diary-card rounded-3xl p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#312E49] block">
                닉네임
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="지나가는 구름"
                className="w-full px-4 py-2.5 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#312E49] block">
                스티커 고르기
              </label>
              <div className="flex items-center gap-1.5">
                {STICKERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSticker(s)}
                    className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center border transition-all ${
                      sticker === s
                        ? 'bg-lavender-100 border-lavender-400 scale-105'
                        : 'bg-white border-lavender-100 hover:bg-lavender-50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#312E49] block">
                메모지 색상
              </label>
              <div className="flex items-center gap-2">
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setNoteColor(c.className)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      c.className
                    } ${
                      noteColor === c.className
                        ? 'ring-2 ring-lavender-400 text-[#312E49]'
                        : 'text-[#6E6A86] opacity-80 hover:opacity-100'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="남기고 싶은 한 마디를 적어주세요..."
              className="flex-1 px-4 py-3 rounded-2xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-2xl bg-gradient-to-r from-lavender-400 to-sky-400 text-white text-sm font-semibold shadow-sm hover:opacity-95"
            >
              <Send className="w-4 h-4" />
              <span>메모 붙이기</span>
            </button>
          </div>
        </form>
      </section>

      {/* 포스트잇 보드 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {guestbook.map((entry, idx) => (
          <div
            key={entry.id}
            className={`rounded-2xl p-5 border shadow-sm flex flex-col justify-between gap-4 transition-transform hover:-translate-y-1 ${
              entry.noteColor
            } ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'} hover:rotate-0`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{entry.sticker}</span>
                <div>
                  <p className="font-semibold text-sm text-[#312E49]">
                    {entry.author}
                  </p>
                  <p className="text-[11px] text-[#6E6A86]">{entry.createdAt}</p>
                </div>
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => deleteGuestbookEntry(entry.id)}
                  className="p-1.5 rounded-full text-[#6E6A86]/70 hover:text-rose-500 hover:bg-white/60 transition-colors"
                  aria-label="메모 삭제"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <p className="font-hand text-xl text-[#312E49] leading-snug">
              {entry.message}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
