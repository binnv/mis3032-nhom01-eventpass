import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const BCRYPT_COST = 10;
const JWT_ALGORITHM = "HS256";

export type SessionPayload = {
  sub: string;
  role: string;
  orgId: string | null;
};

function getSessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || new TextEncoder().encode(secret).length < 32) {
    throw new Error("SESSION_SECRET phải có ít nhất 32 ký tự.");
  }
  return new TextEncoder().encode(secret);
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_COST);
}

export function comparePassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

export async function signJwt(payload: SessionPayload): Promise<string> {
  return new SignJWT({ role: payload.role, orgId: payload.orgId })
    .setProtectedHeader({ alg: JWT_ALGORITHM })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSessionSecret());
}

export async function verifyJwt(token: string): Promise<SessionPayload> {
  const { payload } = await jwtVerify(token, getSessionSecret(), {
    algorithms: [JWT_ALGORITHM],
  });

  if (
    typeof payload.sub !== "string" ||
    typeof payload.role !== "string" ||
    !(typeof payload.orgId === "string" || payload.orgId === null)
  ) {
    throw new Error("JWT có payload không hợp lệ.");
  }

  return {
    sub: payload.sub,
    role: payload.role,
    orgId: payload.orgId,
  };
}
