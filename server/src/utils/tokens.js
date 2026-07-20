import jwt from "jsonwebtoken";

const DEFAULT_EXPIRY = "8h";

export function signToken(payload) {
  const secret = process.env.JWT_SECRET || "dev-secret";
  return jwt.sign(payload, secret, { expiresIn: DEFAULT_EXPIRY });
}

export function verifyToken(token) {
  const secret = process.env.JWT_SECRET || "dev-secret";
  return jwt.verify(token, secret);
}
