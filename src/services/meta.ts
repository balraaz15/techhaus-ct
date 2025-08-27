import { BASE_URL } from "@/constants";
import axios from "axios";

export const getMetaData = async () => {
  const response = await axios.get(`${BASE_URL}/meta`);
  return response;
};
