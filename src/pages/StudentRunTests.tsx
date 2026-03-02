import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TimerBox from "../components/tests/TimerBox";
import ResultScore from "../components/tests/ResultScore";

type TestMeta = {
  id: number;
  durationSec: number;
  attemptsAllowed: number;
  allowRetry: boolean;
  passScore: number;
};

export default function StudentRunTests() {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();

  const [testMeta, setTestMeta] = useState<TestMeta | null>(null);
  const [timeLeftSec, setTimeLeftSec] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [maxScore, setMaxScore] = useState(100);

  const durationSec = testMeta?.durationSec ?? 600;

  useEffect(() => {
    if (!testMeta) return;
    setTimeLeftSec(testMeta.durationSec);
  }, [testMeta]);

  useEffect(() => {
    fetch("/data/tests.json")
      .then((r) => r.json())
      .then((tests: TestMeta[]) => {
        const found = tests.find((t) => t.id === Number(testId));
        setTestMeta(found ?? null);
      });
  }, [testId]);

  function handleSubmit() {
    if (!testMeta) return;

    const spentSec = durationSec - timeLeftSec;

    if (testMeta.attemptsAllowed > 1 && testMeta.allowRetry) {
      navigate(`/student/test/${testId}/result`, {
        replace: true,
        state: {
          earned: totalScore,
          max: maxScore,
          timeSec: spentSec,
          attemptsLeft: testMeta.attemptsAllowed - 1,
        },
      });
      return;
    }

    setShowResult(true);
  }

  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div style={{ flex: 1 }}>
        <button onClick={handleSubmit}>Завершить тест</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {showResult && (
          <ResultScore earned={totalScore} max={maxScore} />
        )}

        <TimerBox
          durationSec={durationSec}
          finished={showResult}
          onTick={setTimeLeftSec}
          onFinish={() => {
            if (!showResult) handleSubmit();
          }}
        />
      </div>
    </div>
  );
}
