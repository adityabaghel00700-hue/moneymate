import React from "react";
import { StatusBar } from "expo-status-bar";
import { FinanceProvider } from "@/storage/FinanceContext";
import BottomTabs from "@/navigation/BottomTabs";

export default function App() {
  return (
    <FinanceProvider>
      <StatusBar style="light" />
      <BottomTabs />
    </FinanceProvider>
  );
}
