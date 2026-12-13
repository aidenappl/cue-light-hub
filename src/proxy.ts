import { NextRequest } from "next/server";
import { updateSession } from "./controller/authController";

export const proxy = async (request: NextRequest) => {
  return await updateSession(request);
};
