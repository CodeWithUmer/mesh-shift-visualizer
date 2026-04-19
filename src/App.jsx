import React from 'react';
import MeshGrid from './components/MeshGrid';
import ControlPanel from './components/ControlPanel';
import ComplexityPanel from './components/ComplexityPanel';
import { meshCircularShift } from './utils/shiftLogic';
import './App.css';

function buildSequentialData(p) {
  return Array.from({ length: p }, (_, idx) => idx);
}

function App() {
  const [pInput, setPInput] = React.useState("16");
  const [qInput, setQInput] = React.useState("5");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [stageIndex, setStageIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [simulation, setSimulation] = React.useState(() => {
    const p = 16;
    const q = 5;
    return meshCircularShift(buildSequentialData(p), p, q);
  });

  const hasStages = simulation.stages.length > 0;

  const runSimulation = React.useCallback(() => {
    const parsedP = Number.parseInt(pInput, 10);
    const parsedQ = Number.parseInt(qInput, 10);

    if (!Number.isInteger(parsedP) || !Number.isInteger(parsedQ)) {
      setErrorMessage("Please enter integer values for both p and q.");
      return;
    }

    try {
      const result = meshCircularShift(buildSequentialData(parsedP), parsedP, parsedQ);
      setSimulation(result);
      setStageIndex(0);
      setIsPlaying(result.stages.length > 1);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message);
      setIsPlaying(false);
    }
  }, [pInput, qInput]);

  React.useEffect(() => {
    if (!isPlaying || !hasStages) {
      return undefined;
    }

    if (stageIndex >= simulation.stages.length - 1) {
      setIsPlaying(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setStageIndex((prev) => Math.min(prev + 1, simulation.stages.length - 1));
    }, 700);

    return () => window.clearTimeout(timer);
  }, [isPlaying, hasStages, stageIndex, simulation.stages.length]);

  const goPrev = () => {
    setStageIndex((prev) => Math.max(prev - 1, 0));
    setIsPlaying(false);
  };

  const goNext = () => {
    setStageIndex((prev) => Math.min(prev + 1, simulation.stages.length - 1));
    setIsPlaying(false);
  };

  const resetStage = () => {
    setStageIndex(0);
    setIsPlaying(false);
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>Mesh Circular Shift Visualizer</h1>
        <p>
          Simulate row-major circular shift on a toroidal mesh and inspect each communication stage.
        </p>
      </section>

      <ControlPanel
        pValue={pInput}
        qValue={qInput}
        onPChange={(event) => setPInput(event.target.value)}
        onQChange={(event) => setQInput(event.target.value)}
        onRun={runSimulation}
        onReset={resetStage}
        onPlayPause={() => setIsPlaying((prev) => !prev)}
        isPlaying={isPlaying}
        hasStages={hasStages}
        errorMessage={errorMessage}
      />

      <MeshGrid
        stages={simulation.stages}
        stageIndex={stageIndex}
        onPrev={goPrev}
        onNext={goNext}
      />

      <ComplexityPanel
        p={simulation.p}
        size={simulation.size}
        normalizedShift={simulation.normalizedShift}
        rowShiftSteps={simulation.rowShiftSteps}
        baseColumnShift={simulation.baseColumnShift}
        maxColumnShift={simulation.maxColumnShift}
        finalFlat={simulation.finalFlat}
      />
    </main>
  );
}

export default App;
