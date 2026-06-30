import Image from "next/image";

export default function NavButton({
  text,
  icon,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 text-[15px] font-medium cursor-pointer"
    >
      <span>{text}</span>

      {icon && (
        <Image
          src={icon}
          alt={text}
          width={12}
          height={12}
        />
      )}
    </button>
  );
}