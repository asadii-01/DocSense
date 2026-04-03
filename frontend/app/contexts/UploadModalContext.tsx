"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface UploadModalContextType {
  isOpen: boolean;
  companyName?: string;
  openModal: (companyName?: string) => void;
  closeModal: () => void;
}

const UploadModalContext = createContext<UploadModalContextType | undefined>(
  undefined,
);

export function UploadModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [companyName, setCompanyName] = useState<string | undefined>();

  const openModal = (company?: string) => {
    setCompanyName(company);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setCompanyName(undefined);
  };

  return (
    <UploadModalContext.Provider
      value={{
        isOpen,
        companyName,
        openModal,
        closeModal,
      }}
    >
      {children}
    </UploadModalContext.Provider>
  );
}

export function useUploadModal() {
  const context = useContext(UploadModalContext);
  if (!context) {
    throw new Error("useUploadModal must be used within UploadModalProvider");
  }
  return context;
}
