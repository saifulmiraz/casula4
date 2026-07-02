import { SITE } from "@/lib/site";

export default function MapEmbed({ className }: { className?: string }) {
  return (
    <iframe
      title={`Map showing ${SITE.name} location in ${SITE.address.locality} ${SITE.address.region}`}
      src={SITE.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className ?? "h-[420px] w-full rounded-card border border-line shadow-soft"}
    />
  );
}
