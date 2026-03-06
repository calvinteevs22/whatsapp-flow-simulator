export default function TypingIndicator() {
  return (
    <div className="flex items-start">
      <div className="bg-white rounded-lg rounded-tl-none px-3 py-2.5 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] bubble-tail-left relative">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-wa-text-secondary"
              style={{
                animation: `bounce-dot 1.4s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
