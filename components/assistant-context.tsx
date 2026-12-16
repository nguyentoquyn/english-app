"use client";

import { createContext, useContext, useMemo, useState } from "react";

type AssistantApi = {
  open: boolean;
  seed: string;
  ticket: number;
  close: () => void;
  openPanel: () => void;
  ask: (line: string) => void;
};

const noop: AssistantApi = {
  open: false,
  seed: "",
  ticket: 0,
  close: () => {},
  openPanel: () => {},
  ask: () => {},
};

const AssistantContext = createContext<AssistantApi>(noop);

export function useAssistant() {
  return useContext(AssistantContext);
}

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [seed, setSeed] = useState("");
  const [ticket, setTicket] = useState(0);
  const api = useMemo<AssistantApi>(
    () => ({
      open,
      seed,
      ticket,
      close: () => setOpen(false),
      openPanel: () => {
        setSeed("");
        setTicket((value) => value + 1);
        setOpen(true);
      },
      ask: (line: string) => {
        setSeed(line);
        setTicket((value) => value + 1);
        setOpen(true);
      },
    }),
    [open, seed, ticket],
  );
  return <AssistantContext.Provider value={api}>{children}</AssistantContext.Provider>;
}
