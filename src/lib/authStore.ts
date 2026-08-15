/**
 * SAFE YATRA — Server-Side In-Memory Auth Store
 *
 * Zero-dependency user/OTP/rate-limit store.
 * Every function is a clean abstraction replaceable with MongoDB/Prisma.
 * Data persists across requests within a single `next dev` session.
 */

import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { OtpPurpose, OtpRecord, UserRole } from '@/types';

// ─── Internal Types ──────────────────────────────────────────────

interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  emergencyContact: string;
  passwordHash: string;
  role: UserRole;
  safeYatraId: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: string;
}

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

// ─── Stores (module-level singletons) ────────────────────────────

const users = new Map<string, StoredUser>(); // key = normalised email
const otpRecords = new Map<string, OtpRecord>(); // key = `${email}:${purpose}`
const rateLimits = new Map<string, RateLimitEntry>(); // key = `otp:${email}`

// ─── Seed Demo Accounts ─────────────────────────────────────────

const DEMO_PASSWORD_HASH = bcrypt.hashSync('demo1234', 10);

function seedDemoUsers() {
  if (users.size > 0) return;

  const demoAccounts: Omit<StoredUser, 'passwordHash'>[] = [
    {
      id: 'user-tourist-1',
      name: 'Demo Tourist',
      email: 'tourist@safeyatra.gov.in',
      phone: '+91 98765 43210',
      nationality: 'Indian',
      emergencyContact: '+91 98111 22334 (Spouse)',
      role: 'TOURIST',
      safeYatraId: 'SY-2026-8942',
      emailVerified: true,
      phoneVerified: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'user-authority-1',
      name: 'Inspector R. Sharma',
      email: 'authority@safeyatra.gov.in',
      phone: '+91 11 2301 0000',
      nationality: 'Indian',
      emergencyContact: '+91 11 2301 1111',
      role: 'AUTHORITY',
      safeYatraId: 'SY-AUTH-001',
      emailVerified: true,
      phoneVerified: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'user-admin-1',
      name: 'System Admin',
      email: 'admin@safeyatra.gov.in',
      phone: '+91 11 2301 9999',
      nationality: 'Indian',
      emergencyContact: '+91 11 2301 9999',
      role: 'ADMIN',
      safeYatraId: 'SY-ADM-001',
      emailVerified: true,
      phoneVerified: false,
      createdAt: new Date().toISOString(),
    },
  ];

  for (const acct of demoAccounts) {
    users.set(acct.email.toLowerCase(), {
      ...acct,
      passwordHash: DEMO_PASSWORD_HASH,
    });
  }
}

seedDemoUsers();

// ─── Helpers ─────────────────────────────────────────────────────

function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

function generateSafeYatraId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SY-2026-${num}`;
}

/** Generates a cryptographically secure random 6-digit OTP string. */
export function generateSecureOtp(): string {
  const bytes = crypto.randomBytes(4);
  const num = bytes.readUInt32BE(0) % 1000000;
  return num.toString().padStart(6, '0');
}

/** Returns a SHA-256 hash of the OTP (we never store plain OTP). */
export function hashOtp(otp: string): string {
  return crypto.createHash('sha256').update(otp).digest('hex');
}

// ─── User CRUD ──────────────────────────────────────────────────

export interface CreateUserInput {
  name: string;
  email: string;
  phone: string;
  nationality: string;
  emergencyContact: string;
  password: string;
  role?: UserRole;
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return users.get(normaliseEmail(email));
}

export function findUserById(id: string): StoredUser | undefined {
  for (const u of users.values()) {
    if (u.id === id) return u;
  }
  return undefined;
}

export async function createUser(input: CreateUserInput): Promise<StoredUser> {
  const email = normaliseEmail(input.email);
  if (users.has(email)) {
    throw new Error('EMAIL_EXISTS');
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const id = `user-${crypto.randomBytes(6).toString('hex')}`;
  const safeYatraId = generateSafeYatraId();

  const user: StoredUser = {
    id,
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    nationality: input.nationality.trim(),
    emergencyContact: input.emergencyContact.trim(),
    passwordHash,
    role: input.role || 'TOURIST',
    safeYatraId,
    emailVerified: false,
    phoneVerified: false,
    createdAt: new Date().toISOString(),
  };

  users.set(email, user);
  return user;
}

export async function verifyPassword(email: string, password: string): Promise<boolean> {
  const user = findUserByEmail(email);
  if (!user) return false;
  return bcrypt.compare(password, user.passwordHash);
}

export function markEmailVerified(email: string): boolean {
  const user = users.get(normaliseEmail(email));
  if (!user) return false;
  user.emailVerified = true;
  return true;
}

export function markPhoneVerified(email: string): boolean {
  const user = users.get(normaliseEmail(email));
  if (!user) return false;
  user.phoneVerified = true;
  return true;
}

export async function updatePassword(email: string, newPassword: string): Promise<boolean> {
  const user = users.get(normaliseEmail(email));
  if (!user) return false;
  user.passwordHash = await bcrypt.hash(newPassword, 12);
  return true;
}

/** Strips the passwordHash before returning to the client. */
export function toSafeUser(user: StoredUser) {
  const { passwordHash, ...safe } = user;
  return safe;
}

// ─── OTP Record CRUD ─────────────────────────────────────────────

const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
const OTP_MAX_ATTEMPTS = 5;

export function createOtpRecord(email: string, purpose: OtpPurpose, otp: string): OtpRecord {
  const key = `${normaliseEmail(email)}:${purpose}`;
  const record: OtpRecord = {
    otpHash: hashOtp(otp),
    purpose,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
    attempts: 0,
    maxAttempts: OTP_MAX_ATTEMPTS,
    verified: false,
    createdAt: Date.now(),
  };
  otpRecords.set(key, record);
  return record;
}

export interface OtpVerifyResult {
  success: boolean;
  error?: string;
  attemptsRemaining?: number;
}

export function verifyOtpRecord(email: string, purpose: OtpPurpose, otp: string): OtpVerifyResult {
  const key = `${normaliseEmail(email)}:${purpose}`;
  const record = otpRecords.get(key);

  if (!record) {
    return { success: false, error: 'No OTP request found. Please request a new verification code.' };
  }

  if (record.verified) {
    return { success: false, error: 'This OTP has already been used.' };
  }

  if (Date.now() > record.expiresAt) {
    otpRecords.delete(key);
    return { success: false, error: 'OTP expired. Please request a new verification code.' };
  }

  if (record.attempts >= record.maxAttempts) {
    otpRecords.delete(key);
    return { success: false, error: 'Too many incorrect attempts. Please request a new OTP.' };
  }

  const inputHash = hashOtp(otp);
  if (inputHash !== record.otpHash) {
    record.attempts += 1;
    const remaining = record.maxAttempts - record.attempts;
    if (remaining <= 0) {
      otpRecords.delete(key);
      return { success: false, error: 'Too many incorrect attempts. Please request a new OTP.', attemptsRemaining: 0 };
    }
    return { success: false, error: `Incorrect verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`, attemptsRemaining: remaining };
  }

  // Success
  record.verified = true;
  return { success: true };
}

export function invalidateOtp(email: string, purpose: OtpPurpose): void {
  const key = `${normaliseEmail(email)}:${purpose}`;
  otpRecords.delete(key);
}

// ─── Rate Limiting ───────────────────────────────────────────────

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 3; // max 3 OTP requests per window

export interface RateLimitResult {
  allowed: boolean;
  error?: string;
  retryAfterSeconds?: number;
}

export function checkOtpRateLimit(email: string): RateLimitResult {
  const key = `otp:${normaliseEmail(email)}`;
  const now = Date.now();
  const entry = rateLimits.get(key);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimits.set(key, { count: 1, windowStart: now });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfter = Math.ceil((entry.windowStart + RATE_LIMIT_WINDOW_MS - now) / 1000);
    return {
      allowed: false,
      error: 'Too many requests. Please try again later.',
      retryAfterSeconds: retryAfter,
    };
  }

  entry.count += 1;
  return { allowed: true };
}
