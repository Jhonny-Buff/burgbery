export function Map() {
  return (
    <div
      className="w-full h-72 md:h-96 rounded-2xl overflow-hidden border border-zinc-800 mb-8 md:mb-12 bg-zinc-900 flex items-center justify-center"
      data-testid="map-container"
      aria-label="Public map location is not configured"
    >
      <div className="text-center px-6">
        <p className="text-white text-lg mb-2">Карта временно отключена</p>
        <p className="text-zinc-400 text-sm">
          Публичное местоположение будет добавлено владельцем проекта после настройки.
        </p>
      </div>
    </div>
  );
}
