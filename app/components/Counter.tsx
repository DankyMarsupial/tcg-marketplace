"use client";
import React, { useState } from "react";

type CounterProps = {
  initial?: number;
  label?: string;
};

export default function Counter({ initial = 0, label = "Count" }: CounterProps) {
  const [count, setCount] = useState<number>(initial);

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        onClick={() => setCount((c) => c + 1)}
      >
        {label}: {count}
      </button>
      <button
        className="text-sm underline"
        onClick={() => setCount(initial)}
      >
        Reset
      </button>
    </div>
  );
}
