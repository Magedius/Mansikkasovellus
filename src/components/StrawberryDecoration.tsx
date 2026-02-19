"use client";

const emojis = ["🍓", "🌿", "☀️", "🍓", "🎨", "🌸", "🍓", "🌿"];

export default function StrawberryDecoration({ size = "lg" }: { size?: "sm" | "lg" }) {
  return (
    <div className="flex justify-center items-center gap-2 select-none" aria-hidden="true">
      {emojis.map((emoji, i) => (
        <span
          key={i}
          className={size === "lg" ? "text-2xl" : "text-lg"}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}
