import { Link } from "react-router-dom";
import { memo } from "react";

function NotFound() {
  return (
    <div className="
      h-[700px] lg:h-[650px] w-full 
      flex flex-col gap-5 items-center justify-center 
      bg-gradient-to-b from-purple-600 to-purple-900
      text-white
    ">
      
      <img
        className="w-[500px] max-w-[90%] drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        src="https://sitechecker.pro/wp-content/uploads/2023/06/404-status-code.png"
        alt="404error"
      />

      <h1 className="text-3xl font-bold tracking-wide">
        Page Not Found
      </h1>

      <Link to="/">
        <button
          className="
            h-12 w-40 
            rounded-3xl 
            bg-white text-purple-700 font-semibold 
            shadow-[0_0_12px_rgba(255,255,255,0.8)]
            hover:bg-purple-200 hover:shadow-[0_0_20px_rgba(255,255,255,1)]
            transition-all duration-200
          "
        >
          Go Home
        </button>
      </Link>
    </div>
  );
}

export default memo(NotFound);
