import { MapPin } from 'lucide-react';

export function Map() {
  return (
    <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-zinc-800 mb-12 bg-zinc-900 flex items-center justify-center">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
      </div>
      <div className="relative text-center px-6">
        <MapPin className="w-8 h-8 text-orange-500 mx-auto mb-3" />
        <p className="text-white text-lg mb-2">Демонстрационная точка</p>
        <p className="text-zinc-300 text-sm">г. Москва, ул. Примерная, д. 123</p>
        <p className="text-zinc-600 text-xs mt-2">Примерный адрес, не реальное местоположение.</p>
      </div>
    </div>
  );
}
