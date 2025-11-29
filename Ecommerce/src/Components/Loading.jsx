import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { memo } from "react";

function Loading() {
  return (
    <div className="w-full h-full flex items-center justify-center py-10">
      <AiOutlineLoading3Quarters
        className="text-5xl text-purple-600 animate-spin drop-shadow-[0_0_10px_rgba(128,0,255,0.5)]"
      />
    </div>
  );
}

export default memo(Loading);
