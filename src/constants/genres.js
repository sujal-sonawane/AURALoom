const GENRE_STYLE_MAP = {
  'Indie Pop': 'bg-[#FF765E]/15 text-[#FF9B88] border-[#FF765E]/25',
  Electronic: 'bg-[#B8A6FF]/15 text-[#CEC1FF] border-[#B8A6FF]/25',
  Synthwave: 'bg-[#B8A6FF]/15 text-[#D7CCFF] border-[#B8A6FF]/25',
  'R&B': 'bg-[#FF765E]/15 text-[#FFA694] border-[#FF765E]/25',
  'Indie Rock': 'bg-[#A8D5C2]/15 text-[#BEE3D3] border-[#A8D5C2]/25',
  Ambient: 'bg-[#A8D5C2]/15 text-[#C5E8D9] border-[#A8D5C2]/25',
  Pop: 'bg-[#FF765E]/15 text-[#FF9B88] border-[#FF765E]/25',
  Jazz: 'bg-[#B8A6FF]/15 text-[#CEC1FF] border-[#B8A6FF]/25',
  'Lo-fi': 'bg-[#A8D5C2]/15 text-[#BEE3D3] border-[#A8D5C2]/25',
  Alternative: 'bg-[#B8A6FF]/15 text-[#CEC1FF] border-[#B8A6FF]/25',
  Acoustic: 'bg-[#A8D5C2]/15 text-[#BEE3D3] border-[#A8D5C2]/25',
  'Hip-Hop': 'bg-[#FF765E]/15 text-[#FF9B88] border-[#FF765E]/25',
  'Dream Pop': 'bg-[#B8A6FF]/15 text-[#D7CCFF] border-[#B8A6FF]/25',
}

const DEFAULT_GENRE_STYLE =
  'bg-[#232632] text-[#A8AAB5] border-[rgba(245,242,236,0.12)]'

/**
 * Return AURALoom tonal badge classes for a given music genre.
 */
export function getGenreStyle(genre) {
  return GENRE_STYLE_MAP[genre] || DEFAULT_GENRE_STYLE
}
