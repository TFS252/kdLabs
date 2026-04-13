// lib/auth-edge.js
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET ||
    "fe32d7a5991a2ca72e06a53b40b58733fc26fede80dfef2967e51733f858a300",
);

export async function verifyTokenEdge(token) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}
