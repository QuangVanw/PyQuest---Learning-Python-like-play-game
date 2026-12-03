"use client";
import {useSyncExternalStore} from "react";
import {initial,type Progress} from "../features/game/progress";

import {restoreProgress} from "../features/game/restore-progress";

export interface ProgressRepository {
  load(): Progress;
  save(progress: Progress): void;
}
const key = "pyquest:progress:v1";
const local: ProgressRepository = {
  load() {
    const raw = localStorage.getItem(key);
    if (!raw) return initial;
    try {
      const saved = JSON.parse(raw);
      return restoreProgress(saved);
    } catch {
      return initial;
    }
  },
  save(progress) { localStorage.setItem(key,JSON.stringify(progress)); },
};
const defaultSnapshot = {progress:initial,ready:false,storageError:false};
let snapshot = defaultSnapshot;
const listeners = new Set<() => void>();

function publish(next: typeof snapshot) {
  snapshot = next;
  listeners.forEach(listener=>listener());
}
function refresh() {
  try {
    publish({progress:local.load(),ready:true,storageError:false});
  } catch {
    publish({...snapshot,ready:true,storageError:true});
  }
}
function handleStorage(event:StorageEvent) {
  if (event.key===key||event.key===null) refresh();
}
function subscribe(listener:()=>void) {
  listeners.add(listener);
  if (listeners.size===1) {
    window.addEventListener("storage",handleStorage);
    refresh();
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage",handleStorage);
  };
}
function setProgress(update:(previous:Progress)=>Progress) {
  let progress = snapshot.progress;
  try {
    if (!snapshot.storageError) progress = local.load();
  } catch {
    // Keep the in-memory snapshot when reading storage is unavailable.
  }
  progress = update(progress);
  try {
    local.save(progress);
    publish({progress,ready:true,storageError:false});
  } catch {
    publish({progress,ready:true,storageError:true});
  }
}
export function useProgress() {
  const state = useSyncExternalStore(subscribe,()=>snapshot,()=>defaultSnapshot);
  return {...state,setProgress};
}