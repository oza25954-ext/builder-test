/**
 * Typed Redux Hooks
 *
 * Type-safe hooks for Redux Toolkit (React Redux v9+).
 * Use these instead of vanilla useDispatch/useSelector.
 */

import { useDispatch, useSelector, useStore } from "react-redux";

import type { AppDispatch, AppStore, RootState } from "./store";

// Typed hooks with .withTypes API (React Redux 9+)
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();
