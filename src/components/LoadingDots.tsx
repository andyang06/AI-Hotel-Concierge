export default function LoadingDots() {
  return (
    <div className="flex space-x-1.5 py-2">
      <div
        className="w-2 h-2 bg-gold-champagne rounded-full animate-bounce-dot"
        style={{ animationDelay: '0s' }}
      ></div>
      <div
        className="w-2 h-2 bg-gold-champagne rounded-full animate-bounce-dot"
        style={{ animationDelay: '0.2s' }}
      ></div>
      <div
        className="w-2 h-2 bg-gold-champagne rounded-full animate-bounce-dot"
        style={{ animationDelay: '0.4s' }}
      ></div>
    </div>
  );
}
