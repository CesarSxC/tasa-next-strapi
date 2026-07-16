export function Target() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-6">
      <svg width={28} height={28}>
        <use xlinkHref="/sprite.svg#mision" />
      </svg>
      <h3 className="text-gray-900 text-lg font-bold leading-tight">Misión</h3>
      <p className="text-gray-600 text-sm font-normal leading-normal">Proveer al mundo ingredientes marinos y alimentos de alta calidad, de manera sostenible.</p>
    </div>
  );
}
