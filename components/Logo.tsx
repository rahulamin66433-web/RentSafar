import Image from "next/image";

export default function Logo({ className = "size-16" }: { className?: string }) {
  return <Image src="/logo.webp" alt="Rent Safar, car and bike rental agency" width={512} height={512} sizes="96px" loading="eager" className={className} />;
}
