import React from 'react';

const MeshGrid = ({ stages, stageIndex, onPrev, onNext }) => {
  const hasStages = stages.length > 0;
  const stage = hasStages ? stages[stageIndex] : null;
  const isFirstStage = stageIndex === 0;
  const isLastStage = stageIndex === stages.length - 1;

  return (
    <section className="panel">
      <div className="panel-header-row">
        <h2>Mesh Grid</h2>
        {hasStages ? (
          <span className="badge">
            Stage {stageIndex + 1}/{stages.length}
          </span>
        ) : null}
      </div>

      {!hasStages ? (
        <p className="panel-subtitle">Run simulation to generate stages.</p>
      ) : (
        <>
          <h3 className="stage-title">{stage.label}</h3>
          <p className="panel-subtitle">{stage.description}</p>
          <div
            className="mesh-grid"
            style={{
              gridTemplateColumns: `repeat(${stage.grid.length}, minmax(44px, 1fr))`,
            }}
          >
            {stage.grid.flat().map((value, idx) => (
              <div key={`${value}-${idx}`} className="mesh-cell">
                {value}
              </div>
            ))}
          </div>
          <div className="button-row">
            <button type="button" onClick={onPrev} disabled={isFirstStage}>
              Previous
            </button>
            <button type="button" onClick={onNext} disabled={isLastStage}>
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default MeshGrid;
