import React, { useEffect, useState } from "react";
import styled from "styled-components";

export type TimerBoxProps = {
  durationSec: number;
  finished?: boolean;
  onFinish?: () => void;
  spentSec?: number;
  onTick?: (timeLeft: number) => void;
};

const Box = styled.aside<{
  danger: boolean;
  finished: boolean;
}>`
  height: 120px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background: #fff;

  border: 2px solid
    ${({ finished, danger }) =>
      finished ? "#e5e7eb" : danger ? "#ffb3b3" : "#cfe0ff"};

  color: ${({ finished, danger }) =>
    finished ? "#475569" : danger ? "#e00000" : "#1b5de0"};

  .label {
    font-size: 14px;
    font-weight: 500;
    opacity: 0.8;
  }

  .time {
    font-size: 42px;
    font-weight: 800;
    line-height: 1;
  }
`;

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function TimerBox({
  durationSec,
  finished = false,
  onFinish,
  spentSec,
  onTick,
}: TimerBoxProps) {
  const [timeLeft, setTimeLeft] = useState(durationSec);

  const danger = timeLeft <= 30;

  useEffect(() => {
    if (finished) return;

    if (timeLeft <= 0) {
      onFinish?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, finished, onFinish]);

  useEffect(() => {
    if (finished) return;
    onTick?.(timeLeft);
  }, [timeLeft, finished, onTick]);

  const formattedTime = formatTime(timeLeft);

  return (
    <Box danger={danger} finished={finished}>
      <div className="label">
        {finished ? "Время выполнения:" : "Осталось времени:"}
      </div>

      <div className="time">
        {finished
          ? formatTime(spentSec ?? durationSec - timeLeft)
          : formattedTime}
      </div>
    </Box>
  );
}
