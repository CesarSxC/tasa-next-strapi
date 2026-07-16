export function ProductTarjet() {
  return (
    <div className="flex flex-col gap-4 rounded-xl overflow-hidden border border-gray-200 bg-white">
      <img className="h-64 w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnNQdxEC0V3cXm_i2hxssfoRr-Dfy7fFORZsI-iF7Ox_a731YROjkGR75ksBOg9w3Rq14o0A6x9h8ztfRGRK3X88zTrjKm0Nr8vIWL9AUGLYxLFnPsbRKVawdB6-KoJf9q3mSOHCkVgD13iwFw276M2HGyrj18twWSsl2iTzetUNI-OY3x9VGBGj1rO2VXFOyZ2OSF7YJIMLNLFojueKuwk3R42zzdTRfjk-7X0qb4Rkp9dJvqQguMK8qOL8JPqPWW5Z0ENgvw_Gc" alt="asd"/>
      <div className="flex flex-col p-6 gap-3">
        <h3 className="text-xl fond-bold text-gray-900">Harina de Pescado</h3>
        <p className="text-gray-600 text-sm">Una fuente de proteína de alta digestibilidad, rica en aminoácidos esenciales, ideal para la acuicultura y la alimentación animal.</p>
        <a className="text-sm font-bold text-primary hover:underline mt-2" href="#">Saber más</a>
      </div>
    </div>
  );
}
