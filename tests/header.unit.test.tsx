import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/header";
describe("localized menu component", () => {
  it("opens/closes with localized controls and restores existing document overflow", async () => {
    document.documentElement.style.overflow = "auto";
    render(<Header locale="ar" variant="b" />);
    const trigger = screen.getByRole("button", { name: "القائمة" });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog").hasAttribute("open")).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.click(screen.getByRole("button", { name: /إغلاق/ }));
    await waitFor(() =>
      expect(trigger.getAttribute("aria-expanded")).toBe("false"),
    );
    expect(document.documentElement.style.overflow).toBe("auto");
  });
  it("preserves hero B when switching locale", () => {
    render(<Header locale="en" variant="b" />);
    expect(
      screen
        .getAllByRole("link", { name: "عرض الصفحة باللغة العربية" })[0]
        .getAttribute("href"),
    ).toBe("/preview/b");
  });
  it("releases body locking if the open menu unmounts during navigation", () => {
    document.documentElement.style.overflow = "";
    const { unmount } = render(<Header locale="en" />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    unmount();
    expect(document.documentElement.style.overflow).toBe("");
  });
  for (const locale of ["ar", "en"] as const) it(`${locale} keeps accessible home navigation with the original symbol only`, () => {
    const {container}=render(<Header locale={locale}/>);
    const brand=container.querySelector<HTMLAnchorElement>(".site-header .brand")!;
    expect(brand.getAttribute("aria-label")).toBeTruthy();
    expect(brand.getAttribute("href")).toBe(locale==="ar"?"/":"/en");
    expect(brand.textContent?.trim()).toBe("");
    expect(brand.querySelector("img")?.getAttribute("src")).toBe("/brand/ruba-symbol.webp");
    expect(container.querySelector(".menu-brand-symbol img")?.getAttribute("src")).toBe("/brand/ruba-symbol.webp");
  });

});
