const TILE = 256;
const ZOOM = 16;
const GRID = 3;

function project(lat: number, lng: number, zoom: number) {
  const scale = TILE * 2 ** zoom;
  const x = ((lng + 180) / 360) * scale;
  const sin = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

export function OfficeMap({
  lat,
  lng,
  name,
  href,
}: {
  lat: number;
  lng: number;
  name: string;
  href: string;
}) {
  const world = project(lat, lng, ZOOM);
  const centerX = Math.floor(world.x / TILE);
  const centerY = Math.floor(world.y / TILE);
  const originX = centerX - 1;
  const originY = centerY - 1;
  const pinX = world.x - originX * TILE;
  const pinY = world.y - originY * TILE;
  const tiles = Array.from({ length: GRID * GRID }, (_, index) => {
    const dx = index % GRID;
    const dy = Math.floor(index / GRID);
    return {
      key: `${originX + dx}-${originY + dy}`,
      src: `https://tile.openstreetmap.org/${ZOOM}/${originX + dx}/${originY + dy}.png`,
    };
  });

  return (
    <div className="relative h-64 w-full overflow-hidden bg-muted md:h-full md:min-h-[22rem]">
      <div
        className="absolute grid grid-cols-3"
        style={{
          width: TILE * GRID,
          height: TILE * GRID,
          left: "50%",
          top: "50%",
          transform: `translate(-${pinX}px, -${pinY}px)`,
        }}
      >
        {tiles.map((tile) => (
          <img key={tile.key} src={tile.src} alt="" width={TILE} height={TILE} className="block size-64 max-w-none" />
        ))}
      </div>
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#d23b3b] shadow-md"
        aria-hidden="true"
      />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10"
        aria-label={`Buka peta ${name} di Google Maps`}
      />
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-1 bottom-1 z-20 rounded bg-white/90 px-1.5 py-0.5 text-[10px] text-[#3d3d3d]"
      >
        © OpenStreetMap
      </a>
    </div>
  );
}
