export default function Card({ children, className = "", hover = false, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-card border border-warmgrey-300/60 overflow-hidden ${
        hover ? "transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
