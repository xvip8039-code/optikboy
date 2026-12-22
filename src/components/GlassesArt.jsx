// Mahsulot kartasi uchun yengil SVG rasm (model rangi va shakliga mos)
const lenses = {
  round: 'M5 50a40 38 0 1 0 80 0a40 38 0 1 0 -80 0z',
  square: 'M5 30Q5 20 15 20H75Q85 20 85 30V68Q85 80 73 80H17Q5 80 5 68z',
  aviator: 'M5 28Q45 14 85 28Q90 80 52 88Q10 85 5 28z',
  cat: 'M0 12Q30 30 85 30Q90 75 48 78Q8 80 0 12z',
};

export default function GlassesArt({ product }) {
  return (
    <svg viewBox="-10 0 220 100" className="h-auto w-full" role="img" aria-label={product.name}>
      {['translate(0 0)', 'translate(200 0) scale(-1 1)'].map((transform) => (
        <path key={transform} d={lenses[product.shape]} transform={transform} fill={product.lens} fillOpacity="0.75" stroke={product.frame} strokeWidth="7" strokeLinejoin="round" />
      ))}
      <path d="M84 40Q100 24 116 40" fill="none" stroke={product.frame} strokeWidth="6" />
    </svg>
  );
}
