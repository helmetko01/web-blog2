import { useState } from 'react';
import { Camera, MapPin, Plus, X } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { createPastelIllustration } from '../data/mockData';

export default function GalleryPage() {
  const { photos, addPhoto, isAdmin } = useBlog();
  const [activePhoto, setActivePhoto] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleAddPhoto = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];
    const tilt = tilts[photos.length % tilts.length];
    addPhoto({
      id: `photo-${Date.now()}`,
      title: title.trim(),
      location: location.trim() || '어느 멋진 날',
      date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      caption: caption.trim() || '소중한 필름 한 컷',
      tilt,
      image:
        imageUrl.trim() ||
        createPastelIllustration(title.trim(), '#BAE6FD', '#DDD6FE'),
    });
    setTitle('');
    setLocation('');
    setCaption('');
    setImageUrl('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8">
      {/* 헤더 */}
      <section className="diary-card washi-tape rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-lavender-50/80 via-white to-sky-50/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-lavender-500 bg-lavender-100 px-3 py-1 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              <span>POLAROID PHOTOLOG</span>
            </div>
            <h1 className="font-hand text-3xl sm:text-4xl font-bold text-[#312E49]">
              폴라로이드 사진첩 📷
            </h1>
            <p className="text-sm text-[#6E6A86]">
              시간이 지나도 바래지 않는 빛과 색감을 작은 인화지에 담아두었어요.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-lavender-400 to-sky-400 text-white shadow-sm hover:opacity-95 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>폴라로이드 추가</span>
            </button>
          )}
        </div>

        {/* 새 사진 추가 폼 (관리자 전용) */}
        {isAdmin && showAddForm && (
          <form
            onSubmit={handleAddPhoto}
            className="mt-6 pt-6 border-t border-lavender-200/70 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="사진 제목 *"
              required
              className="px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="촬영 장소 (예: 서울 한강공원)"
              className="px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="사진 아래 손글씨 메모"
              className="px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="이미지 URL (선택, 미입력 시 일러스트 생성)"
              className="px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 text-sm focus:outline-none focus:ring-2 focus:ring-lavender-300"
            />
            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 rounded-full text-xs text-[#6E6A86] bg-white border border-lavender-200"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full text-xs font-semibold bg-lavender-500 text-white hover:bg-lavender-400"
              >
                사진첩에 붙이기
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 폴라로이드 그리드 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            className={`polaroid-frame text-left rounded-sm ${photo.tilt} cursor-pointer`}
          >
            <div className="aspect-[4/3] bg-lavender-50 overflow-hidden mb-3">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-1 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#6E6A86]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-sky-400" />
                  {photo.location}
                </span>
                <span>{photo.date}</span>
              </div>
              <h2 className="font-hand text-xl font-bold text-[#312E49] leading-snug">
                {photo.title}
              </h2>
              <p className="font-hand text-base text-[#6E6A86] line-clamp-1">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </section>

      {/* 라이트박스 모달 */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#312E49]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl border border-lavender-200 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6E6A86]">
                {activePhoto.location} · {activePhoto.date}
              </span>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="p-1.5 rounded-full hover:bg-lavender-50 text-[#6E6A86]"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-lavender-50 max-h-[60vh]">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-hand text-2xl font-bold text-[#312E49]">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-[#6E6A86]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
