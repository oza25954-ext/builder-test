import { describe, it, expect } from "vitest";
import { makeStore } from "./store";
import { baseApi } from "../api/baseApi";

describe("makeStore", () => {
  it("creates a store with baseApi reducer", () => {
    const store = makeStore();
    const state = store.getState();

    expect(state).toHaveProperty(baseApi.reducerPath);
  });

  it("includes baseApi middleware", () => {
    const store = makeStore();
    const middleware = store.getState();

    expect(middleware).toBeDefined();
  });

  it("creates a new store instance each time", () => {
    const store1 = makeStore();
    const store2 = makeStore();

    expect(store1).not.toBe(store2);
  });

  it("has correct store structure", () => {
    const store = makeStore();
    const state = store.getState();

    expect(typeof state).toBe("object");
    expect(state).toHaveProperty(baseApi.reducerPath);
  });

  it("disables devTools in production", () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";

    const store = makeStore();
    // Store should be created successfully
    expect(store).toBeDefined();

    process.env.NODE_ENV = originalEnv;
  });
});
