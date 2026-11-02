import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      const data = url.endsWith("/GetStatusInfo")
        ? {
            typeInfos: [{ type: 1, name: "全域" }],
            unitUnitInfos: { "1": { name: "秒" } },
          }
        : {
            updatedTime: "2026-01-01T00:00:00Z",
            typesContainers: {
              "1": [
                {
                  key: "sample-key",
                  type: 1,
                  items: [{ unit: 1, amount: 2, limit: 5 }],
                },
              ],
            },
          };

      return new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json" },
      });
    })
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("loads rate limit status and filters keys", async () => {
  render(<App />);

  expect(screen.getByRole("button", { name: "更新" })).toBeInTheDocument();
  expect(await screen.findByText("sample-key")).toBeInTheDocument();
  expect(screen.getByText("2/5")).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "全域" })).toBeChecked();

  fireEvent.change(screen.getByPlaceholderText("過濾Key"), {
    target: { value: "other" },
  });

  expect(screen.queryByText("sample-key")).not.toBeInTheDocument();
});

test("shows an error when the API is unavailable", async () => {
  vi.mocked(fetch).mockRejectedValue(new Error("API unavailable"));
  render(<App />);

  expect(await screen.findByText(/\[ERROR InfoData\]/)).toBeInTheDocument();
});
