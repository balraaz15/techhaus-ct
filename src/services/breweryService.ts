import { BASE_URL, PER_PAGE } from "@/constants";
import axios from "axios";

// const perPageQuery = `per_page=${PER_PAGE}`;

export const getBreweryList = async () => {
  const response = await axios.get(`${BASE_URL}`);
  return response;
};

export const getBreweryDetail = async (id: string) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response;
};

export const searchBreweries = async (searchQuery: string) => {
  const response = await axios.get(`${BASE_URL}/search?query=${searchQuery}`);
  return response;
};
