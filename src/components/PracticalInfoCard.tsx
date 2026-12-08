import React from "react";
import type { PracticalInfoItem } from "@/data/types";

interface PracticalInfoCardProps {
  item: PracticalInfoItem;
}

export function PracticalInfoCard({ item }: PracticalInfoCardProps) {
  return (
    <div className="rounded-[4px] bg-[#FBF7EE] p-[22px] text-[15px] leading-[1.6] text-[#40342D]">
      <h3 className="font-semibold text-[#2F4728]">{item.title}</h3>
      <div className="mt-1.5">
        {item.isPlaceholder ? (
          <span className="placeholder-tag">{item.details}</span>
        ) : (
          <p>{item.details}</p>
        )}
      </div>
    </div>
  );
}
