import { memo } from "react";

function AppFooter() {
  return (
    <footer className="
      h-[70px] 
      w-full 
      backdrop-blur-lg 
      bg-[rgba(140,0,255,0.25)] 
      text-white 
      text-[15px] 
      flex 
      items-center 
      justify-between 
      px-6 
      border-t 
      border-[rgba(255,255,255,0.25)]
      shadow-[0_0_20px_rgba(140,0,255,0.3)]
    ">
      <span className="tracking-wide">© 2025 | CodeYogi</span>
      <span className="tracking-wide">Powered by CodeYogi</span>
    </footer>
  );
}

export default memo(AppFooter);
