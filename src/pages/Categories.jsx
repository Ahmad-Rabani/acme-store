import { Link } from "react-router";
import Card from "@/componenets/ui/Card";
import categories from "@/data/categories";

export default function Categories() {
  return (
    <div className="grid grid-cols-2 gap-1 pb-4">
      {categories.map(({ id, to, label, backdrop }) => (
        <Link
          key={id}
          to={to}
          aria-label={`Shop ${label}`}
          className="block w-full"
        >
          <Card className="relative flex aspect-[2/1] w-full min-h-0 min-w-0 items-center justify-center overflow-hidden">
            <img
              src={backdrop}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
              <span className="text-[7vw] font-light">
                {label.toUpperCase()}
              </span>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
