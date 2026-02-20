"use client"

import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

interface TansteckProvoderProps{
    children: React.ReactNode,
}
const TansteckProvoder = ({ children }: TansteckProvoderProps) => {
    const [queryClient] = useState(() => {
        return new QueryClient();
    });

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

export default TansteckProvoder;