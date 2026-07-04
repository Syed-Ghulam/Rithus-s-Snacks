import Image from "next/image";

export default function NavButton({
  text,
  icon,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="  group
          flex items-center gap-1 text-[15px] font-medium cursor-pointer
          hover:text-[#8B4513]
          hover:-translate-y-0.5
          transition-all duration-300
        "
    >
      <span>{text}</span>

      {icon && (
        <Image
          src={icon}
          alt={text}
          width={12}
          height={12}
          className="transition-transform duration-300 group-hover:rotate-180"
        />
      )}
    </button>
  );
}