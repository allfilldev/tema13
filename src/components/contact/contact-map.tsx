type ContactMapProps = {
  alamat: string;
  judul: string;
};

export function ContactMap({ alamat, judul }: ContactMapProps) {
  return (
    <div className="relative -mt-[190px] leading-[1px]">
      <iframe
        title={judul}
        src={`https://www.google.com/maps?q=${encodeURIComponent(alamat)}&output=embed`}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[700px] w-full border-0 invert"
      />
    </div>
  );
}
