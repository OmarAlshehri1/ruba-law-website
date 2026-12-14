import React from "react";
import {fireEvent,render,screen} from "@testing-library/react";
import {describe,it,expect,vi} from "vitest";
import {ErrorState} from "@/components/error-state";
describe("localized error recovery",()=>{
 for(const locale of ["ar","en"] as const)it(`${locale} exposes an alert, recovery callback and localized home destination`,()=>{
  const reset=vi.fn();render(<ErrorState locale={locale} reset={reset}/>);
  expect(screen.getByRole("alert")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:locale==="ar"?"إعادة المحاولة":"Try again"}));
  expect(reset).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("link").getAttribute("href")).toBe(locale==="ar"?"/":"/en");
 });
});
