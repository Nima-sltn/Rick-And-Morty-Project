import { render } from "@testing-library/react";
import { Skeleton, DetailSkeleton, GridSkeleton } from "../shared/components/Skeleton";
import { describe, it, expect } from "vitest";

describe("Skeleton Component", () => {
  it("renders basic skeleton with given variant", () => {
    const { container } = render(
      <Skeleton variant="rectangular" width={100} height={50} />
    );
    const el = container.querySelector(".animate-pulse");
    expect(el).toBeTruthy();
  });

  it("renders detail skeleton structure", () => {
    const { container } = render(<DetailSkeleton />);
    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(0);
  });

  it("renders grid skeleton with correct item count", () => {
    const { container } = render(<GridSkeleton count={6} />);
    const cards = container.querySelectorAll(".border");
    expect(cards.length).toBe(6);
  });
});
