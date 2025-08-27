import { Brewery } from "@/types";
import secureLocalStorage from "react-secure-storage";

export const addToFav = (newFavId: string) => {
  secureLocalStorage.setItem("favorites", JSON.stringify(newFavId));
};
