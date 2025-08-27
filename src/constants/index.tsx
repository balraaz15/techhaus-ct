import { HeartIcon, HomeIcon } from "lucide-react";

export const PER_PAGE = 10;

export const BASE_URL = "https://api.openbrewerydb.org/v1/breweries";

export const menuItems = [
  {
    url: "/",
    title: "Home",
    icon: <HomeIcon className="size-4" />,
  },
  {
    url: "/favorites",
    title: "Favorites",
    icon: <HeartIcon className="size-4" />,
  },
];
