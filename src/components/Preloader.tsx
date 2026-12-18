import { portfolioConfig } from "../config/portfolio.config";

interface PreloaderProps {
  progress: number;
  done: boolean;
}

export function Preloader({ progress, done }: PreloaderProps) {
  return (
    <div
      className={`preloader-curtain${done ? " is-done" : ""}`}
      aria-hidden={done}
    >
      <img
        src={portfolioConfig.brand.monogramPath}
        alt=""
        className="preloader-mark"
      />
      <div className="preloader-track">
        <div
          className="preloader-fill"
          style={{ width: `${Math.min(Math.max(progress, 8), 100)}%` }}
        />
      </div>
      <div className="preloader-label">
        INITIALIZING 3D ENGINE · {Math.round(progress)}%
      </div>
    </div>
  );
}
