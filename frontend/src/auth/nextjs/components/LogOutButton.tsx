"use client"

import { PowerOff } from "lucide-react";
import { logOut } from "../actions";
import { cn } from "@/lib/utils";

interface LogOutButtonProps {
  className?: string;
}

export function LogOutButton({ className }: LogOutButtonProps) {
  return (
    <button
      onClick={async () => await logOut()}
      className={className}
    >
      <PowerOff className="h-5 w-5 flex-shrink-0" />
      <span>Logout</span>
    </button>
  );
}