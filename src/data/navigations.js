import { BadgePercent, Star, Store, Tickets, TrendingUp } from "lucide-react";

const navigations = [
  { id: "store", to: "/products", label: "STORE", Icon: Store },
  { id: "offers", to: "/offers", label: "OFFERS", Icon: Tickets },
  {
    id: "sales",
    to: "/sales",
    label: "SALES",
    Icon: BadgePercent,
  },
  {
    id: "best-selling",
    to: "/best-selling",
    label: "BEST SELLING",
    Icon: TrendingUp,
  },
  { id: "fullstars", to: "/fullstars", label: "5-STAR REVIEWS", Icon: Star },
];

export default navigations;
