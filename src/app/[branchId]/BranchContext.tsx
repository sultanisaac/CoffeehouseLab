"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Order } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";

interface BranchContextType {
  branch: BranchConfig;
  liveOrders: Order[];
  hasNewOnlineOrder: boolean;
  setHasNewOnlineOrder: (val: boolean) => void;
}

const BranchContext = createContext<BranchContextType | undefined>(undefined);

export function BranchProvider({ 
  children, 
  branch, 
  initialOrders 
}: { 
  children: ReactNode; 
  branch: BranchConfig; 
  initialOrders: Order[]; 
}) {
  const [liveOrders, setLiveOrders] = useState<Order[]>(initialOrders);
  const [hasNewOnlineOrder, setHasNewOnlineOrder] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`/api/orders/branch?branchId=${branch.id}`);
        if (res.ok) {
          const newOrders = await res.json();
          if (newOrders.length > liveOrders.length && liveOrders.length > 0) {
            setHasNewOnlineOrder(true);
          }
          setLiveOrders(newOrders);
        }
      } catch (err) {}
    };

    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, [branch.id, liveOrders.length]);

  return (
    <BranchContext.Provider value={{ branch, liveOrders, hasNewOnlineOrder, setHasNewOnlineOrder }}>
      {children}
    </BranchContext.Provider>
  );
}

export function useBranchContext() {
  const context = useContext(BranchContext);
  if (context === undefined) {
    throw new Error("useBranchContext must be used within a BranchProvider");
  }
  return context;
}
