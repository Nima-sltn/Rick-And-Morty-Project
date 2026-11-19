import { test, expect } from "@playwright/test";
import type { Character } from "../src/shared/types/api.types";

test.skip(({ isMobile }) => isMobile, "Keyboard navigation uses desktop controls.");

const character: Character = {
  id: 1,
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth", url: "https://rickandmortyapi.com/api/location/1" },
  location: { name: "Citadel", url: "https://rickandmortyapi.com/api/location/3" },
  image: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  episode: [],
  url: "https://rickandmortyapi.com/api/character/1",
  created: "2017-11-04T18:48:46.250Z",
};

test.beforeEach(async ({ page }) => {
  await page.route("https://rickandmortyapi.com/api/**", async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    let json;
    if (pathname.startsWith("/api/location/")) {
      const id = Number(pathname.split("/").pop());
      json = { id, name: id === 1 ? "Earth" : "Citadel", dimension: "C-137", type: "Planet", residents: [] };
    } else if (pathname === "/api/character/1") {
      json = character;
    } else {
      json = { info: { count: 1, pages: 1, next: null, prev: null }, results: [character] };
    }
    await route.fulfill({ json });
  });
  await page.goto("/");
});

test("location buttons support Enter and Space without closing the details drawer", async ({ page }) => {
  await page.getByRole("button", { name: "Character card for Rick Sanchez" }).press("Enter");
  const detail = page.getByTestId("character-detail");
  for (const [name, key, title] of [
    [/^Origin/, "Enter", "Earth"],
    [/^Last Known Location/, "Space", "Citadel"],
  ] as const) {
    const trigger = detail.getByRole("button", { name });
    await trigger.press(key);
    const dialog = page.getByRole("dialog", { name: title, exact: true });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("C-137")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(detail).toBeVisible();
    await expect(trigger).toBeFocused();
  }
});

test("favorite and comparison controls do not select the character", async ({ page }) => {
  await page.getByRole("button", { name: "Add Rick Sanchez to favorites" }).press("Space");
  await expect(page.getByRole("button", { name: "Remove Rick Sanchez from favorites" })).toBeVisible();
  await expect(page.getByTestId("character-detail")).not.toBeVisible();
  await page.getByRole("button", { name: "Compare Rick Sanchez", exact: true }).press("Enter");
  await expect(page.getByTestId("character-detail")).not.toBeVisible();
});

test("command palette keeps the background inert, executes commands, and dismisses from the backdrop", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.click();
  const palette = page.getByRole("dialog", { name: "Command palette" });
  const search = palette.getByRole("textbox", { name: "Search commands" });
  await expect(search).toBeFocused();
  await page.getByTestId("search-input").focus();
  await expect(search).toBeFocused();
  await search.press("Tab");
  await expect(palette.getByRole("button", { name: /Switch to .* Mode/ })).toBeFocused();
  await search.fill("Filter:");
  await search.press("ArrowDown");
  await search.press("Enter");
  await expect(palette).not.toBeVisible();
  await expect(page.getByRole("group", { name: "Filter by status" }).getByRole("button", { name: "Dead", exact: true })).toHaveAttribute("aria-pressed", "true");
  await trigger.click();
  await palette.getByRole("button", { name: "Dismiss modal" }).click({ position: { x: 5, y: 5 } });
  await expect(palette).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
