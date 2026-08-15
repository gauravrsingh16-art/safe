/**
 * SAFE YATRA — JWT Token Service
 * Signs and verifies JWT tokens for session management.
 * Tokens are stored in HttpOnly cookies.
 */

import jwt from 'jsonwebtoken';
import { UserRole } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'safe-yatra-dev-jwt-secret-key-change-in-production-2026';
const TOKEN_EXPIRY = '24h';
export const AUTH_COOKIE_NAME = 'sy-auth-token';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  name: string;
  safeYatraId: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch {
    return null;
  }
}

/** Returns Set-Cookie header value for an auth token. */
export function createAuthCookieHeader(token: string): string {
  const maxAge = 24 * 60 * 60; // 24 hours in seconds
  return `${AUTH_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

/** Returns Set-Cookie header value to clear the auth cookie. */
export function clearAuthCookieHeader(): string {
  return `${AUTH_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
