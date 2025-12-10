import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Funnel } from "lucide-react";

const DashboardPage: React.FC = () => {
  return (
    <div className="p-10">
      <div className="w-full flex justify-between items-center">
        <h1 className="text-2xl text-zinc-700 font-semibold">
          Dashboard Overview
        </h1>
        <Sheet>
          <SheetTrigger className="text-zinc-800 py-1 px-5 border border-zinc-800 rounded cursor-pointer flex items-center space-x-4 hover:bg-gray-50">
            <span className="text-lg">Filters</span>
            <Funnel className="size-5 text-zinc-700"/>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>
                Filter by date ranges, accounts and categories
              </SheetDescription>
            </SheetHeader>
            <input type="date" />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default DashboardPage;
