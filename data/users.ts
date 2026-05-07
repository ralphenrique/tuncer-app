import AsyncStorage from '@react-native-async-storage/async-storage';

import { mockUsers } from '@/data/mock';
import type { User, UserInput } from '@/types/User';

const USERS_STORAGE_KEY = 'my-app.users';

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function normalizePhone(phoneNumber: string) {
  return phoneNumber.replace(/\D/g, '');
}

function normalizeUser(user: User): User {
  return {
    ...user,
    fullName: user.fullName.trim(),
    email: normalizeEmail(user.email),
    phoneNumber: normalizePhone(user.phoneNumber),
    address: user.address.trim(),
  };
}

export function normalizeUserInput(input: UserInput): UserInput {
  return {
    fullName: input.fullName.trim(),
    email: normalizeEmail(input.email),
    phoneNumber: normalizePhone(input.phoneNumber),
    role: input.role,
    address: input.address.trim(),
  };
}

function createUserId(existingUsers: User[]) {
  const idSeed = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  if (existingUsers.some((user) => user.id === idSeed)) {
    return createUserId(existingUsers);
  }

  return idSeed;
}

async function readStoredUsers() {
  const storedUsers = await AsyncStorage.getItem(USERS_STORAGE_KEY);

  if (!storedUsers) {
    return null;
  }

  try {
    const parsedUsers = JSON.parse(storedUsers) as unknown;

    if (!Array.isArray(parsedUsers)) {
      return null;
    }

    return parsedUsers.map((user) => normalizeUser(user as User));
  } catch {
    return null;
  }
}

export async function saveUsers(users: User[]) {
  const normalizedUsers = users.map(normalizeUser);
  await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(normalizedUsers));
  return normalizedUsers;
}

async function seedUsers() {
  return saveUsers(mockUsers);
}

export async function loadUsers() {
  const storedUsers = await readStoredUsers();

  if (!storedUsers || storedUsers.length === 0) {
    return seedUsers();
  }

  return storedUsers;
}

export async function getUserById(id: string) {
  const users = await loadUsers();
  return users.find((user) => user.id === id) ?? null;
}

export function getDuplicateFieldErrors(users: User[], input: UserInput) {
  const normalizedInput = normalizeUserInput(input);
  const emailExists = users.some((user) => normalizeEmail(user.email) === normalizedInput.email);
  const phoneExists = users.some(
    (user) => normalizePhone(user.phoneNumber) === normalizedInput.phoneNumber
  );

  return {
    email: emailExists ? 'Email already exists.' : undefined,
    phoneNumber: phoneExists ? 'Phone number already exists.' : undefined,
  };
}

export async function addUser(input: UserInput) {
  const users = await loadUsers();
  const normalizedInput = normalizeUserInput(input);
  const duplicateErrors = getDuplicateFieldErrors(users, normalizedInput);
  const duplicateMessages = Object.values(duplicateErrors).filter(Boolean);

  if (duplicateMessages.length > 0) {
    throw new Error(duplicateMessages.join(' '));
  }

  const newUser: User = {
    id: createUserId(users),
    ...normalizedInput,
  };

  await saveUsers([...users, newUser]);
  return newUser;
}