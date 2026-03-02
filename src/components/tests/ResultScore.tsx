import React from "react";

export type ResultScoreProps = {
  earned: number;
  max: number;
};

export default function ResultScore({ earned, max }: ResultScoreProps) {
  const percent = max > 0 ? Math.round((earned / max) * 100) : 0;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Ваш результат</h2>
      <p>
        {earned} из {max} баллов ({percent}%)
      </p>
    </div>
  );
}
