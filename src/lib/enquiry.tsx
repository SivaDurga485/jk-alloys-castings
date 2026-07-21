import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { scrollToId } from "./scroll";

interface EnquiryContextValue {
  selectedProduct: string;
  setSelectedProduct: (product: string) => void;
  requestEnquiry: (product?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [selectedProduct, setSelectedProduct] = useState("");

  const requestEnquiry = useCallback((product?: string) => {
    if (product) setSelectedProduct(product);
    scrollToId("contact");
  }, []);

  const value = useMemo(
    () => ({ selectedProduct, setSelectedProduct, requestEnquiry }),
    [selectedProduct, requestEnquiry]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
}
