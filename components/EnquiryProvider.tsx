"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CATALOGUE, type Formulation } from "@/data/catalogue";
import { EnquiryModal } from "./EnquiryModal";

interface EnquiryContextValue {
  selectedIds: string[];
  selectedItems: Formulation[];
  isSelected: (id: string) => boolean;
  toggleItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearSelection: () => void;
  openModal: () => void;
  closeModal: () => void;
}

const STORAGE_KEY = "bripha_selected_formulations_v1";
const EMPTY_IDS: string[] = [];
const VALID_ID_SET = new Set(CATALOGUE.map((item) => item.id));

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedIds: string[] = EMPTY_IDS;

function readSelectedIdsSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    if (!raw) {
      cachedIds = EMPTY_IDS;
      return cachedIds;
    }
    const parsed = JSON.parse(raw);
    cachedIds = Array.isArray(parsed)
      ? parsed.filter(
          (id): id is string => typeof id === "string" && VALID_ID_SET.has(id),
        )
      : EMPTY_IDS;
    return cachedIds;
  } catch {
    return EMPTY_IDS;
  }
}

function writeSelectedIds(nextIds: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextIds);
    window.sessionStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedIds = nextIds;
  } catch {
    cachedIds = nextIds;
  }
  listeners.forEach((listener) => listener());
}

function subscribeSelectedIds(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const selectedIds = useSyncExternalStore(
    subscribeSelectedIds,
    readSelectedIdsSnapshot,
    () => EMPTY_IDS,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const selectedItems = useMemo(() => {
    const map = new Map(CATALOGUE.map((item) => [item.id, item]));
    return selectedIds
      .map((id) => map.get(id))
      .filter((item): item is Formulation => Boolean(item));
  }, [selectedIds]);

  const isSelected = useCallback(
    (id: string) => selectedIdSet.has(id),
    [selectedIdSet],
  );

  const toggleItem = useCallback((id: string) => {
    const current = readSelectedIdsSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeSelectedIds(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = readSelectedIdsSnapshot();
    writeSelectedIds(current.filter((item) => item !== id));
  }, []);

  const clearSelection = useCallback(() => {
    writeSelectedIds(EMPTY_IDS);
  }, []);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      selectedIds,
      selectedItems,
      isSelected,
      toggleItem,
      removeItem,
      clearSelection,
      openModal,
      closeModal,
    }),
    [
      selectedIds,
      selectedItems,
      isSelected,
      toggleItem,
      removeItem,
      clearSelection,
      openModal,
      closeModal,
    ],
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal
        isOpen={isModalOpen}
        selectedItems={selectedItems}
        onClose={closeModal}
        onRemoveItem={removeItem}
        onClearSelection={clearSelection}
      />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}
