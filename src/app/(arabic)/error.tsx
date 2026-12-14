"use client";
import { ErrorState } from "@/components/error-state";
export default function Error({reset}:{error:Error & {digest?:string};reset:()=>void}) { return <ErrorState locale="ar" reset={reset}/>; }
