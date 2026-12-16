// Each layer follows the same arc, with progressively offset control points.
export function Waves() {
  return (
    <div className="waves" aria-hidden>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1600 700"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="silk" x1="0" y1=".1" x2=".38" y2=".8">
            <stop stopColor="#f0fffb" />
            <stop offset=".25" stopColor="#adf8d8" />
            <stop offset=".47" stopColor="#48eaa0" />
            <stop offset=".66" stopColor="#11ce7a" />
            <stop offset="1" stopColor="#c3ffea" />
          </linearGradient>
          <linearGradient id="glass" x2=".15" y2=".97">
            <stop stopColor="#fff" />
            <stop offset=".32" stopColor="#b6ffe4" stopOpacity=".4" />
            <stop offset=".6" stopColor="#22e387" stopOpacity=".24" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="light">
            <stop stopColor="#fff" stopOpacity=".2" />
            <stop offset=".35" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(1600,-44) scale(-1,1.13)" : ""}>
            <path
              d="M-30 20 C180 455 480 274 845 510 L845 740H-30Z"
              fill="url(#silk)"
              opacity=".42"
            />
            <path
              d="M-30 95C180 500 430 245 805 566V760H-30Z"
              fill="url(#silk)"
            />
            {Array.from({ length: 40 }, (_, j) => (
              <path
                key={j}
                d={`M-30 ${82 + j * 6}C${156 + j} ${515 - j * 1.8} 485 ${235 + j * 5} 850 565`}
                stroke="url(#light)"
                strokeOpacity=".34"
                fill="none"
              />
            ))}
            <path
              d="M-30 208C160 477 320 237 815 565V760H-30Z"
              fill="url(#glass)"
              stroke="#fff"
              strokeWidth="2"
            />
            <path
              d="M-30 310C140 275 300 447 810 522V780H-30Z"
              fill="url(#glass)"
              opacity=".72"
            />
            <path
              d="M-30 445C143 415 356 262 815 612V780H-30Z"
              fill="url(#glass)"
              stroke="#fff"
              opacity=".8"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
