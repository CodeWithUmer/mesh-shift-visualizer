import React from 'react';

const ComplexityPanel = ({
  p,
  size,
  normalizedShift,
  rowShiftSteps,
  baseColumnShift,
  maxColumnShift,
  finalFlat,
}) => {
  const isPermutation = new Set(finalFlat).size === p;
  const matchesExpected = finalFlat.every((value, idx) => value === ((idx - normalizedShift + p) % p));

  return (
    <section className="panel">
      <h2>Complexity and Verification</h2>
      <ul className="analysis-list">
        <li>Mesh dimension: {size} x {size}</li>
        <li>Normalized shift q&apos;: {normalizedShift}</li>
        <li>Horizontal neighbor steps: {rowShiftSteps}</li>
        <li>Base vertical steps per column: {baseColumnShift}</li>
        <li>Max vertical stage count: {maxColumnShift}</li>
        <li>Communication critical path: O(sqrt(p)) (bounded by row + column phases)</li>
      </ul>
      <div className="verify-box">
        <p>Permutation check: {isPermutation ? "PASS" : "FAIL"}</p>
        <p>Index mapping check: {matchesExpected ? "PASS" : "FAIL"}</p>
      </div>
    </section>
  );
};

export default ComplexityPanel;
