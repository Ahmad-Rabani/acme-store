import { twMerge } from "cn";

export default function RatingStars({ rating = 0, className }) {
  return (
    <div className={twMerge("flex text-2xl", className)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= rating ? "text-stars-filled" : "text-stars-empty"}
        >
          ★
        </span>
      ))}
    </div>
  );
}
