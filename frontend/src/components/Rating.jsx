import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';

export default function Rating({ value = 0, text }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1.5 text-sm">
      <div
        className="flex items-center gap-0.5 text-amber-400"
        aria-label={`Rating: ${value} out of 5`}
      >
        {stars.map((star) => (
          <span key={star}>
            {value >= star ? (
              <FaStar className="w-3.5 h-3.5" />
            ) : value >= star - 0.5 ? (
              <FaStarHalfAlt className="w-3.5 h-3.5" />
            ) : (
              <FaRegStar className="w-3.5 h-3.5 text-slate-300" />
            )}
          </span>
        ))}
      </div>

      {text && <span className="text-xs font-medium text-slate-500">{text}</span>}
    </div>
  );
}
