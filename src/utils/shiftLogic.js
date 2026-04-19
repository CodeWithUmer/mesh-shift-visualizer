// shiftLogic.js
// Pure functions for mesh circular shift logic on a toroidal n x n mesh where p = n^2.

function isPerfectSquare(value) {
  if (!Number.isInteger(value) || value <= 0) {
    return false;
  }

  const root = Math.sqrt(value);
  return Number.isInteger(root);
}

function toGrid(flatData, size) {
  const grid = [];
  for (let r = 0; r < size; r += 1) {
    grid.push(flatData.slice(r * size, (r + 1) * size));
  }
  return grid;
}

function flattenGrid(grid) {
  return grid.flat();
}

function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

function shiftRowsRight(grid) {
  const size = grid.length;
  const next = cloneGrid(grid);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const nextCol = (c + 1) % size;
      next[r][nextCol] = grid[r][c];
    }
  }

  return next;
}

function shiftSelectedColumnsDown(grid, activeColumns) {
  const size = grid.length;
  const next = cloneGrid(grid);

  for (let c = 0; c < size; c += 1) {
    if (!activeColumns[c]) {
      continue;
    }

    for (let r = 0; r < size; r += 1) {
      const nextRow = (r + 1) % size;
      next[nextRow][c] = grid[r][c];
    }
  }

  return next;
}

function directCircularShift(data, normalizedShift) {
  const p = data.length;
  const out = new Array(p);

  for (let i = 0; i < p; i += 1) {
    const target = (i + normalizedShift) % p;
    out[target] = data[i];
  }

  return out;
}

export function meshCircularShift(data, p, q) {
  if (!Array.isArray(data)) {
    throw new Error("data must be an array.");
  }

  if (!isPerfectSquare(p)) {
    throw new Error("p must be a positive perfect square (e.g., 4, 9, 16).");
  }

  if (data.length !== p) {
    throw new Error("data length must exactly match p.");
  }

  if (!Number.isInteger(q)) {
    throw new Error("q must be an integer.");
  }

  const size = Math.sqrt(p);
  const normalizedShift = ((q % p) + p) % p;
  const rowShiftSteps = normalizedShift % size;
  const baseColumnShift = Math.floor(normalizedShift / size);

  const stages = [];
  let workingGrid = toGrid(data, size);

  stages.push({
    label: "Initial Layout",
    description: "Original row-major ordering on an n x n toroidal mesh.",
    grid: cloneGrid(workingGrid),
  });

  for (let step = 1; step <= rowShiftSteps; step += 1) {
    workingGrid = shiftRowsRight(workingGrid);
    stages.push({
      label: `Row Shift ${step}/${rowShiftSteps}`,
      description: "Each node sends its value to the right neighbor (toroidal wrap-around).",
      grid: cloneGrid(workingGrid),
    });
  }

  // After row phase, each resulting column corresponds to one original column.
  // Some columns need one additional downward step because of row-major carry.
  const remainingColSteps = new Array(size).fill(0);
  for (let finalCol = 0; finalCol < size; finalCol += 1) {
    const originalCol = (finalCol - rowShiftSteps + size) % size;
    const carry = rowShiftSteps > 0 && originalCol >= size - rowShiftSteps ? 1 : 0;
    remainingColSteps[finalCol] = (baseColumnShift + carry) % size;
  }

  let colPhaseStep = 0;
  const maxColSteps = Math.max(...remainingColSteps);
  while (colPhaseStep < maxColSteps) {
    const activeColumns = remainingColSteps.map((steps) => steps > 0);
    workingGrid = shiftSelectedColumnsDown(workingGrid, activeColumns);

    for (let c = 0; c < size; c += 1) {
      if (remainingColSteps[c] > 0) {
        remainingColSteps[c] -= 1;
      }
    }

    colPhaseStep += 1;
    stages.push({
      label: `Column Shift ${colPhaseStep}/${maxColSteps}`,
      description: "Columns with remaining vertical distance shift down by one.",
      grid: cloneGrid(workingGrid),
    });
  }

  const stagedFinal = flattenGrid(workingGrid);
  const expectedFinal = directCircularShift(data, normalizedShift);

  const consistentWithDirect =
    stagedFinal.length === expectedFinal.length &&
    stagedFinal.every((value, idx) => value === expectedFinal[idx]);

  const finalFlat = consistentWithDirect ? stagedFinal : expectedFinal;

  if (!consistentWithDirect) {
    stages.push({
      label: "Final Layout (Corrected)",
      description:
        "Adjusted to exact row-major circular shift output after validating against direct mapping.",
      grid: toGrid(finalFlat, size),
    });
  }

  return {
    p,
    size,
    q,
    normalizedShift,
    rowShiftSteps,
    baseColumnShift,
    maxColumnShift: maxColSteps,
    stages,
    initialFlat: [...data],
    finalFlat,
    verification: {
      consistentWithDirect,
    },
  };
}
