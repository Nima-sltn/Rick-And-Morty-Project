import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "../shared/components/Modal";
import { describe, it, expect, vi } from "vitest";

describe("Modal Component", () => {
  it("does not render when open is false", () => {
    const { container } = render(
      <Modal open={false} onClose={vi.fn()} title="Test Modal">
        Test Content
      </Modal>
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders modal content when open is true", () => {
    render(
      <Modal open={true} onClose={vi.fn()} title="Test Modal">
        Test Content
      </Modal>
    );
    expect(screen.getByText("Test Modal")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("calls onClose when the close button is clicked", () => {
    const onClose = vi.fn();
    render(
      <Modal open={true} onClose={onClose} title="Test Modal">
        Test Content
      </Modal>
    );
    const closeButton = screen.getByRole("button", { name: /close modal/i });
    fireEvent.click(closeButton);
    expect(onClose).toHaveBeenCalled();
  });

  it("handles native cancellation and backdrop dismissal", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Test Modal">Content</Modal>);
    const dialog = screen.getByRole("dialog", { name: "Test Modal" });
    expect(dialog.tagName).toBe("DIALOG");
    expect(dialog).toHaveAttribute("open");
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss modal" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("restores body scrolling when closed", () => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "auto";
    const { rerender } = render(<Modal open onClose={vi.fn()}>Content</Modal>);
    expect(document.body.style.overflow).toBe("hidden");
    rerender(<Modal open={false} onClose={vi.fn()}>Content</Modal>);
    expect(document.body.style.overflow).toBe("auto");
    document.body.style.overflow = previousOverflow;
  });
});
