import { STORAGE_KEYS } from '@/lib/storage-keys';
import { getFromStorage, setInStorage, removeFromStorage } from '@/hooks/use-local-storage';
import type { UserProfile } from '@/types';

export function getProfile(): UserProfile | null {
  return getFromStorage<UserProfile>(STORAGE_KEYS.USER_PROFILE);
}

export function saveProfile(profile: UserProfile): void {
  setInStorage(STORAGE_KEYS.USER_PROFILE, profile);
}

export function hasProfile(): boolean {
  return getProfile() !== null;
}

export function clearProfile(): void {
  removeFromStorage(STORAGE_KEYS.USER_PROFILE);
}
