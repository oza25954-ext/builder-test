import { describe, it, expect, beforeEach, vi } from "vitest";
import { useAuthStore } from "./authStore";
import * as storage from "../utils/storage";

// Mock storage utilities
vi.mock("../utils/storage", () => ({
  setStorageItem: vi.fn(),
  removeStorageItem: vi.fn(),
}));

describe("authStore", () => {
  beforeEach(() => {
    // Reset store before each test
    useAuthStore.getState().clearAuth();
    vi.clearAllMocks();
  });

  it("initializes with default state", () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });

  it("sets credentials correctly", () => {
    const user = {
      id: "1",
      email: "test@example.com",
      name: "Test User",
    };
    const token = "test-token-123";

    useAuthStore.getState().setCredentials(user, token);

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(user);
    expect(state.token).toBe(token);
    expect(storage.setStorageItem).toHaveBeenCalledWith(
      "pegasus_auth_token",
      token,
    );
  });

  it("logs out correctly", () => {
    // First set credentials
    const user = {
      id: "1",
      email: "test@example.com",
      name: "Test User",
    };
    useAuthStore.getState().setCredentials(user, "token");

    // Then logout
    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(storage.removeStorageItem).toHaveBeenCalledWith(
      "pegasus_auth_token",
    );
  });

  it("clears auth correctly", () => {
    // First set credentials
    const user = {
      id: "1",
      email: "test@example.com",
      name: "Test User",
    };
    useAuthStore.getState().setCredentials(user, "token");

    // Then clear auth
    useAuthStore.getState().clearAuth();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(storage.removeStorageItem).toHaveBeenCalledWith(
      "pegasus_auth_token",
    );
  });

  it("selectors work correctly", () => {
    const user = {
      id: "1",
      email: "test@example.com",
      name: "Test User",
    };
    useAuthStore.getState().setCredentials(user, "token");

    const isAuthenticated = useAuthStore.getState().isAuthenticated;
    const currentUser = useAuthStore.getState().user;
    const token = useAuthStore.getState().token;

    expect(isAuthenticated).toBe(true);
    expect(currentUser).toEqual(user);
    expect(token).toBe("token");
  });
});
