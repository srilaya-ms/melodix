import Image from "next/image";

export function InstructorAvatar({
  src,
  name,
}: {
  src: string;
  name: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-sky-200/40 shadow-[0_0_24px_-6px_rgba(186,230,253,0.6)]">
        <Image
          src={src}
          alt={name}
          width={112}
          height={112}
          className="h-full w-full object-cover"
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Instructor</p>
      <p className="text-lg font-semibold">{name}</p>
    </div>
  );
}