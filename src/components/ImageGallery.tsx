export default function ImageGallery() {
  const images = [
    '/IMG001.jpg',
    '/IMG002.jpg',
    '/IMG003.jpg',
    '/IMG004.jpg',
    '/IMG005.jpg',
  ];

  return (
    <div className="px-4 py-3">
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {images.map((src, index) => (
          <div
            key={index}
            className="flex-shrink-0 snap-start"
            style={{
              width: 'calc(50vw - 24px)',
              maxWidth: '200px',
              aspectRatio: '9/16'
            }}
          >
            <img
              src={src}
              alt={`Screenshot ${index + 1}`}
              className="w-full h-full object-cover rounded-xl shadow-lg"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}