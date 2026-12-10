import type { Data } from '@puckeditor/core';
import {
  defaultPuckData,
  type VintzBlocks,
  type VintzRootProps,
} from './puckConfig';

const STORAGE_KEY = 'vintz_puck_page_data_v2';

export type VintzPageData = Data<VintzBlocks, VintzRootProps>;

export function loadPuckData(): VintzPageData {
  if (typeof window === 'undefined') return defaultPuckData;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPuckData;
    const parsed = JSON.parse(raw) as VintzPageData;
    if (!parsed || !Array.isArray(parsed.content)) {
      return defaultPuckData;
    }
    return parsed;
  } catch {
    return defaultPuckData;
  }
}

export function savePuckData(data: VintzPageData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save Puck data to localStorage:', err);
  }
}

export function resetPuckData(): VintzPageData {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return defaultPuckData;
}
