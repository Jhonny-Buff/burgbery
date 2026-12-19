import { MapPin } from 'lucide-react';

export function Map() {
  return (
    <div
      className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden border border-zinc-800 mb-8 md:mb-12 bg-zinc-900 flex items-center justify-center"
      data-testid="map-container"
      aria-label="Демонстрационное местоположение"
    >
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        <div className="absolute left-1/4 top-1/3 w-1/2 h-px bg-zinc-500 rotate-12" />
        <div className="absolute left-1/3 top-2/3 w-1/2 h-px bg-zinc-500 -rotate-12" />
      </div>
      <div className="relative text-center px-6">
        <div className="mx-auto mb-3 w-14 h-14 rounded-full bg-orange-500/15 border border-orange-500/40 flex items-center justify-center">
          <MapPin className="w-7 h-7 text-orange-500" />
        </div>
        <p className="text-white text-lg mb-2">Демонстрационная точка</p>
        <p className="text-zinc-300 text-sm">г. Москва, ул. Примерная, д. 123</p>
        <p className="text-zinc-600 text-xs mt-2">Адрес приведён только для примера, карта не привязана к реальному месту.</p>
      </div>
    </div>
  );
}
