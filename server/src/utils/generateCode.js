import { customAlphabet } from "nanoid";

const alphabet =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const createNanoId = customAlphabet(alphabet, 7);
export const generateShortUrl = () => createNanoId();
