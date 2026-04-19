import React from 'react';

const ControlPanel = ({
  pValue,
  qValue,
  onPChange,
  onQChange,
  onRun,
  onReset,
  onPlayPause,
  isPlaying,
  hasStages,
  errorMessage,
}) => {
  const playLabel = isPlaying ? "Pause" : "Play";

  return (
    <section className="panel">
      <h2>Controls</h2>
      <p className="panel-subtitle">
        `p` is total nodes (must be a perfect square), `q` is shift distance.
      </p>
      <div className="control-grid">
        <label className="field">
          <span>p (nodes)</span>
          <input type="number" min="1" step="1" value={pValue} onChange={onPChange} />
        </label>
        <label className="field">
          <span>q (shift)</span>
          <input type="number" step="1" value={qValue} onChange={onQChange} />
        </label>
      </div>
      <div className="button-row">
        <button type="button" onClick={onRun}>
          Run Simulation
        </button>
        <button type="button" onClick={onPlayPause} disabled={!hasStages}>
          {playLabel}
        </button>
        <button type="button" className="ghost-button" onClick={onReset} disabled={!hasStages}>
          Reset Stage
        </button>
      </div>
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
    </section>
  );
};

export default ControlPanel;
