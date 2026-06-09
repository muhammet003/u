export function LocationMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border-color">
      <iframe
        title={label}
        src={src}
        width="100%"
        height="360"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block"
      />
    </div>
  );
}
