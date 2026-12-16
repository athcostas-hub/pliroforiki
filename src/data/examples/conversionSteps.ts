import type { LoopConversion, SimStep } from '../../types/aepp';

type VarsMap = Record<string, string | number>;

function round2(n: number): number {
  return Number(n.toFixed(2));
}

function findLine(lines: string[], predicate: (trimmed: string) => boolean, occurrence = 0): number {
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    if (predicate(lines[i].trim())) {
      if (count === occurrence) return i;
      count++;
    }
  }
  return 0;
}

function findLastLine(lines: string[], predicate: (trimmed: string) => boolean): number {
  for (let i = lines.length - 1; i >= 0; i--) {
    if (predicate(lines[i].trim())) return i;
  }
  return lines.length - 1;
}

interface BranchOutcome {
  matched: boolean;
  condText: string;
  actionDesc: string;
  varsAfter: VarsMap;
  branchOutput?: string;
}

interface SelectionEval2 {
  initialVars: VarsMap;
  afterInputVars: VarsMap;
  inputDesc: string;
  cond1: BranchOutcome;
  cond2: BranchOutcome;
  finalOutput: string;
  finalOutDesc: string;
}

interface SwitchBranchEval {
  caseLabel: string;
  matched: boolean;
  actionDesc: string;
  varsAfter: VarsMap;
  branchOutput?: string;
}

interface SwitchEval {
  initialVars: VarsMap;
  afterInputVars: VarsMap;
  inputDesc: string;
  switchExprDesc: string;
  branches: SwitchBranchEval[];
  finalOutput: string;
  finalOutDesc: string;
}

interface Multi3Eval {
  initialVars: VarsMap;
  afterInputVars: VarsMap;
  inputDesc: string;
  cond1Text: string;
  cond1True: boolean;
  b1Desc: string;
  b1Vars: VarsMap;
  b1Output?: string;
  cond2Text: string;
  cond2True: boolean;
  b2Desc: string;
  b2Vars: VarsMap;
  b2Output?: string;
  b3Desc: string;
  b3Vars: VarsMap;
  b3Output?: string;
  finalOutput: (branchIdx: 1 | 2 | 3) => string;
  finalOutDesc: (branchIdx: 1 | 2 | 3) => string;
}

interface Multi4Eval {
  initialVars: VarsMap;
  afterInputVars: VarsMap;
  inputDesc: string;
  cond1Text: string;
  cond1True: boolean;
  c1Desc: string;
  c1Vars: VarsMap;
  c1Output?: string;
  cond2Text: string;
  cond2True: boolean;
  c2Desc: string;
  c2Vars: VarsMap;
  c2Output?: string;
  cond3Text: string;
  cond3True: boolean;
  c3Desc: string;
  c3Vars: VarsMap;
  c3Output?: string;
  c4Desc: string;
  c4Vars: VarsMap;
  c4Output?: string;
  finalOutput: (branchIdx: 1 | 2 | 3 | 4) => string;
  finalOutDesc: (branchIdx: 1 | 2 | 3 | 4) => string;
}

function buildDoubleSimpleIfSteps(
  lines: string[],
  evaluate: (values: Record<string, number>) => SelectionEval2
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const cond1Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 0);
  const trueIdx = cond1Idx + 1;
  const cond2Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 1);
  const falseIdx = cond2Idx + 1;
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const ev = evaluate(values);
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[196, 25]],
        vars: ev.initialVars,
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης μορφής με 2 διαδοχικά απλά ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [
          [196, 25],
          [196, 86],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: ev.inputDesc,
      },
      {
        lineIndex: cond1Idx,
        stateKind: ev.cond1.matched ? 'true' : 'false',
        activeNodeId: 'node-cond1',
        condLabel: ev.cond1.matched ? '1η ΑΝ: ΑΛΗΘΗΣ' : '1η ΑΝ: ΨΕΥΔΗΣ',
        path: [
          [196, 86],
          [196, 172],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `1ος έλεγχος: ${ev.cond1.condText} → ${ev.cond1.matched ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      },
    ];

    let curVars = ev.afterInputVars;
    const curOutputs: string[] = [];

    if (ev.cond1.matched) {
      curVars = ev.cond1.varsAfter;
      if (ev.cond1.branchOutput !== undefined) {
        curOutputs.push(ev.cond1.branchOutput);
      }
      steps.push({
        lineIndex: trueIdx,
        stateKind: 'true',
        activeNodeId: 'node-true',
        condLabel: 'Εκτέλεση 1ου ΑΝ',
        path: [
          [196, 172],
          [332, 172],
          [332, 233],
        ],
        vars: curVars,
        outputs: [...curOutputs],
        explanation: ev.cond1.actionDesc,
      });
    }

    steps.push({
      lineIndex: cond2Idx,
      stateKind: ev.cond2.matched ? 'true' : 'false',
      activeNodeId: 'node-cond2',
      condLabel: ev.cond2.matched ? '2η ΑΝ: ΑΛΗΘΗΣ' : '2η ΑΝ: ΨΕΥΔΗΣ',
      path: ev.cond1.matched
        ? [
            [332, 233],
            [332, 286],
            [196, 286],
            [196, 350],
          ]
        : [
            [196, 172],
            [68, 172],
            [68, 286],
            [196, 286],
            [196, 350],
          ],
      vars: curVars,
      outputs: [...curOutputs],
      explanation: `2ος έλεγχος (εκτελείται πάντα): ${ev.cond2.condText} → ${ev.cond2.matched ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
    });

    if (ev.cond2.matched) {
      curVars = ev.cond2.varsAfter;
      if (ev.cond2.branchOutput !== undefined) {
        curOutputs.push(ev.cond2.branchOutput);
      }
      steps.push({
        lineIndex: falseIdx,
        stateKind: 'true',
        activeNodeId: 'node-false',
        condLabel: 'Εκτέλεση 2ου ΑΝ',
        path: [
          [196, 350],
          [332, 350],
          [332, 411],
        ],
        vars: curVars,
        outputs: [...curOutputs],
        explanation: ev.cond2.actionDesc,
      });
    }

    const finalOutputs = [...curOutputs, ev.finalOutput];
    steps.push({
      lineIndex: outIdx,
      stateKind: 'neutral',
      activeNodeId: 'node-out',
      condLabel: 'Έξοδος',
      path: ev.cond2.matched
        ? [
            [332, 411],
            [332, 464],
            [196, 464],
            [196, 511],
          ]
        : [
            [196, 350],
            [68, 350],
            [68, 464],
            [196, 464],
            [196, 511],
          ],
      vars: curVars,
      outputs: finalOutputs,
      explanation: ev.finalOutDesc,
    });

    steps.push({
      lineIndex: endIdx,
      stateKind: 'neutral',
      activeNodeId: 'node-end',
      condLabel: 'ΤΕΛΟΣ',
      path: [
        [196, 511],
        [196, 583],
      ],
      vars: curVars,
      outputs: finalOutputs,
      explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
    });

    return steps;
  };
}

function buildSwitchFanoutSteps(
  lines: string[],
  evaluate: (values: Record<string, number>) => SwitchEval
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const switchIdx = findLine(lines, (t) => t.startsWith('ΕΠΙΛΕΞΕ '));
  const caseIndices: number[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('ΠΕΡΙΠΤΩΣΗ ')) {
      caseIndices.push(i);
    }
  }
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const ev = evaluate(values);

    // 2-branch ΕΠΙΛΕΞΕ -> uses compound-if flowchart
    if (ev.branches.length === 2) {
      const b1 = ev.branches[0];
      const b2 = ev.branches[1];
      const isTrue = b1.matched;
      const chosen = isTrue ? b1 : b2;
      const condLine = caseIndices[0] ?? switchIdx;
      const branchLine = (isTrue ? caseIndices[0] : caseIndices[1]) + 1;
      const curOutputs: string[] = [];
      if (chosen.branchOutput !== undefined) curOutputs.push(chosen.branchOutput);
      const finalOutputs = [...curOutputs, ev.finalOutput];

      return [
        {
          lineIndex: startIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-start',
          condLabel: 'Συνθήκη: Αναμονή',
          path: [[230, 26]],
          vars: ev.initialVars,
          outputs: [],
          explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης δομής ΕΠΙΛΕΞΕ.',
        },
        {
          lineIndex: inputIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-input',
          condLabel: 'Είσοδος',
          path: [
            [230, 26],
            [230, 91],
          ],
          vars: ev.afterInputVars,
          outputs: [],
          explanation: ev.inputDesc,
        },
        {
          lineIndex: condLine,
          stateKind: isTrue ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: isTrue ? `ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel}: ΑΛΗΘΗΣ` : `ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel}: ΨΕΥΔΗΣ`,
          path: [
            [230, 91],
            [230, 182],
          ],
          vars: ev.afterInputVars,
          outputs: [],
          explanation: `${ev.switchExprDesc}: έλεγχος ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel} → ${isTrue ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (μετάβαση στην ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ)'}.`,
        },
        {
          lineIndex: branchLine,
          stateKind: isTrue ? 'true' : 'false',
          activeNodeId: isTrue ? 'node-true' : 'node-false',
          condLabel: `ΠΕΡΙΠΤΩΣΗ ${chosen.caseLabel}`,
          path: isTrue
            ? [
                [230, 182],
                [365, 182],
                [365, 253],
              ]
            : [
                [230, 182],
                [95, 182],
                [95, 253],
              ],
          vars: chosen.varsAfter,
          outputs: [...curOutputs],
          explanation: chosen.actionDesc,
        },
        {
          lineIndex: outIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-out',
          condLabel: 'Έξοδος',
          path: isTrue
            ? [
                [365, 253],
                [365, 322],
                [230, 322],
                [230, 364],
              ]
            : [
                [95, 253],
                [95, 322],
                [230, 322],
                [230, 364],
              ],
          vars: chosen.varsAfter,
          outputs: finalOutputs,
          explanation: ev.finalOutDesc,
        },
        {
          lineIndex: endIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-end',
          condLabel: 'ΤΕΛΟΣ',
          path: [
            [230, 364],
            [230, 420],
          ],
          vars: chosen.varsAfter,
          outputs: finalOutputs,
          explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
        },
      ];
    }

    // 3-branch ΕΠΙΛΕΞΕ -> uses multi-if flowchart
    const b1 = ev.branches[0];
    const b2 = ev.branches[1];
    const b3 = ev.branches[2];
    const c1Line = caseIndices[0] ?? switchIdx;
    const c2Line = caseIndices[1] ?? switchIdx;
    const c3Line = caseIndices[2] ?? switchIdx;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[148, 26]],
        vars: ev.initialVars,
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης δομής ΕΠΙΛΕΞΕ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [
          [148, 26],
          [148, 90],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: ev.inputDesc,
      },
      {
        lineIndex: c1Line,
        stateKind: b1.matched ? 'true' : 'false',
        activeNodeId: 'node-cond1',
        condLabel: b1.matched ? `ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel}: ΑΛΗΘΗΣ` : `ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel}: ΨΕΥΔΗΣ`,
        path: [
          [148, 90],
          [148, 176],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `${ev.switchExprDesc}: 1ος έλεγχος ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel} → ${b1.matched ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      },
    ];

    let chosen = b3;
    const curOutputs: string[] = [];
    let toOutPath: Array<[number, number]>;

    if (b1.matched) {
      chosen = b1;
      if (b1.branchOutput !== undefined) curOutputs.push(b1.branchOutput);
      steps.push({
        lineIndex: c1Line + 1,
        stateKind: 'true',
        activeNodeId: 'node-b1',
        condLabel: `ΠΕΡΙΠΤΩΣΗ ${b1.caseLabel}`,
        path: [
          [148, 176],
          [362, 176],
        ],
        vars: b1.varsAfter,
        outputs: [...curOutputs],
        explanation: b1.actionDesc,
      });
      toOutPath = [
        [362, 176],
        [474, 176],
        [474, 414],
        [148, 414],
        [148, 452],
      ];
    } else {
      steps.push({
        lineIndex: c2Line,
        stateKind: b2.matched ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: b2.matched ? `ΠΕΡΙΠΤΩΣΗ ${b2.caseLabel}: ΑΛΗΘΗΣ` : `ΠΕΡΙΠΤΩΣΗ ${b2.caseLabel}: ΨΕΥΔΗΣ`,
        path: [
          [148, 176],
          [148, 282],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `${ev.switchExprDesc}: 2ος έλεγχος ΠΕΡΙΠΤΩΣΗ ${b2.caseLabel} → ${b2.matched ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      });

      if (b2.matched) {
        chosen = b2;
        if (b2.branchOutput !== undefined) curOutputs.push(b2.branchOutput);
        steps.push({
          lineIndex: c2Line + 1,
          stateKind: 'true',
          activeNodeId: 'node-b2',
          condLabel: `ΠΕΡΙΠΤΩΣΗ ${b2.caseLabel}`,
          path: [
            [148, 282],
            [362, 282],
          ],
          vars: b2.varsAfter,
          outputs: [...curOutputs],
          explanation: b2.actionDesc,
        });
        toOutPath = [
          [362, 282],
          [474, 282],
          [474, 414],
          [148, 414],
          [148, 452],
        ];
      } else {
        chosen = b3;
        if (b3.branchOutput !== undefined) curOutputs.push(b3.branchOutput);
        steps.push({
          lineIndex: c3Line + 1,
          stateKind: 'false',
          activeNodeId: 'node-b3',
          condLabel: 'ΠΕΡΙΠΤΩΣΗ ΑΛΛΙΩΣ',
          path: [
            [148, 282],
            [148, 372],
          ],
          vars: b3.varsAfter,
          outputs: [...curOutputs],
          explanation: b3.actionDesc,
        });
        toOutPath = [
          [148, 372],
          [148, 452],
        ];
      }
    }

    const finalOutputs = [...curOutputs, ev.finalOutput];
    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: toOutPath,
        vars: chosen.varsAfter,
        outputs: finalOutputs,
        explanation: ev.finalOutDesc,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [
          [148, 452],
          [148, 510],
        ],
        vars: chosen.varsAfter,
        outputs: finalOutputs,
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

function buildNestedIfSteps(
  lines: string[],
  evaluate: (values: Record<string, number>) => Multi3Eval
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const cond1Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 0);
  const b1Idx = cond1Idx + 1;
  const cond2Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 1);
  const b2Idx = cond2Idx + 1;
  const else2Idx = findLine(lines, (t) => t === 'ΑΛΛΙΩΣ', 1);
  const b3Idx = else2Idx + 1;
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const ev = evaluate(values);
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[290, 25]],
        vars: ev.initialVars,
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης εμφωλευμένης ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [
          [290, 25],
          [290, 86],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: ev.inputDesc,
      },
      {
        lineIndex: cond1Idx,
        stateKind: ev.cond1True ? 'true' : 'false',
        activeNodeId: 'node-cond1',
        condLabel: ev.cond1True ? 'Εξωτ. ΑΝ: ΑΛΗΘΗΣ' : 'Εξωτ. ΑΝ: ΨΕΥΔΗΣ',
        path: [
          [290, 86],
          [290, 172],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `Εξωτερικός έλεγχος: ${ev.cond1Text} → ${ev.cond1True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ (είσοδος στο ΑΛΛΙΩΣ)'}.`,
      },
    ];

    let branchIdx: 1 | 2 | 3 = 1;
    let curVars = ev.b1Vars;
    const curOutputs: string[] = [];
    let toOutPath: Array<[number, number]>;

    if (ev.cond1True) {
      branchIdx = 1;
      curVars = ev.b1Vars;
      if (ev.b1Output !== undefined) curOutputs.push(ev.b1Output);
      steps.push({
        lineIndex: b1Idx,
        stateKind: 'true',
        activeNodeId: 'node-b1',
        condLabel: 'Κλάδος 1 (Αληθής)',
        path: [
          [290, 172],
          [424, 172],
          [424, 249],
        ],
        vars: curVars,
        outputs: [...curOutputs],
        explanation: ev.b1Desc,
      });
      toOutPath = [
        [424, 249],
        [424, 398],
        [256, 398],
        [256, 438],
      ];
    } else {
      steps.push({
        lineIndex: cond2Idx,
        stateKind: ev.cond2True ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: ev.cond2True ? 'Εσωτ. ΑΝ: ΑΛΗΘΗΣ' : 'Εσωτ. ΑΝ: ΨΕΥΔΗΣ',
        path: [
          [290, 172],
          [166, 172],
          [166, 260],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `Εσωτερικός έλεγχος: ${ev.cond2Text} → ${ev.cond2True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      });

      if (ev.cond2True) {
        branchIdx = 2;
        curVars = ev.b2Vars;
        if (ev.b2Output !== undefined) curOutputs.push(ev.b2Output);
        steps.push({
          lineIndex: b2Idx,
          stateKind: 'true',
          activeNodeId: 'node-b2',
          condLabel: 'Κλάδος 2 (Αληθής)',
          path: [
            [166, 260],
            [256, 260],
            [256, 343],
          ],
          vars: curVars,
          outputs: [...curOutputs],
          explanation: ev.b2Desc,
        });
        toOutPath = [
          [256, 343],
          [256, 438],
        ];
      } else {
        branchIdx = 3;
        curVars = ev.b3Vars;
        if (ev.b3Output !== undefined) curOutputs.push(ev.b3Output);
        steps.push({
          lineIndex: b3Idx,
          stateKind: 'false',
          activeNodeId: 'node-b3',
          condLabel: 'Κλάδος 3 (ΑΛΛΙΩΣ)',
          path: [
            [166, 260],
            [80, 260],
            [80, 343],
          ],
          vars: curVars,
          outputs: [...curOutputs],
          explanation: ev.b3Desc,
        });
        toOutPath = [
          [80, 343],
          [80, 398],
          [256, 398],
          [256, 438],
        ];
      }
    }

    const finalOutputs = [...curOutputs, ev.finalOutput(branchIdx)];
    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: toOutPath,
        vars: curVars,
        outputs: finalOutputs,
        explanation: ev.finalOutDesc(branchIdx),
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [
          [256, 438],
          [256, 493],
        ],
        vars: curVars,
        outputs: finalOutputs,
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

function buildMultiIfSteps(
  lines: string[],
  evaluate: (values: Record<string, number>) => Multi3Eval
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const cond1Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 0);
  const b1Idx = cond1Idx + 1;
  const cond2Idx = findLine(lines, (t) => t.startsWith('ΑΛΛΙΩΣ_ΑΝ '), 0);
  const b2Idx = cond2Idx + 1;
  const elseIdx = findLine(lines, (t) => t === 'ΑΛΛΙΩΣ', 0);
  const b3Idx = elseIdx + 1;
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const ev = evaluate(values);
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[148, 26]],
        vars: ev.initialVars,
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης Πολλαπλής ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [
          [148, 26],
          [148, 90],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: ev.inputDesc,
      },
      {
        lineIndex: cond1Idx,
        stateKind: ev.cond1True ? 'true' : 'false',
        activeNodeId: 'node-cond1',
        condLabel: ev.cond1True ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
        path: [
          [148, 90],
          [148, 176],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `1ος έλεγχος: ${ev.cond1Text} → ${ev.cond1True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      },
    ];

    let branchIdx: 1 | 2 | 3 = 1;
    let curVars = ev.b1Vars;
    const curOutputs: string[] = [];
    let toOutPath: Array<[number, number]>;

    if (ev.cond1True) {
      branchIdx = 1;
      curVars = ev.b1Vars;
      if (ev.b1Output !== undefined) curOutputs.push(ev.b1Output);
      steps.push({
        lineIndex: b1Idx,
        stateKind: 'true',
        activeNodeId: 'node-b1',
        condLabel: 'Κλάδος 1',
        path: [
          [148, 176],
          [362, 176],
        ],
        vars: curVars,
        outputs: [...curOutputs],
        explanation: ev.b1Desc,
      });
      toOutPath = [
        [362, 176],
        [474, 176],
        [474, 414],
        [148, 414],
        [148, 452],
      ];
    } else {
      steps.push({
        lineIndex: cond2Idx,
        stateKind: ev.cond2True ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: ev.cond2True ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
        path: [
          [148, 176],
          [148, 282],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `2ος έλεγχος: ${ev.cond2Text} → ${ev.cond2True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      });

      if (ev.cond2True) {
        branchIdx = 2;
        curVars = ev.b2Vars;
        if (ev.b2Output !== undefined) curOutputs.push(ev.b2Output);
        steps.push({
          lineIndex: b2Idx,
          stateKind: 'true',
          activeNodeId: 'node-b2',
          condLabel: 'Κλάδος 2',
          path: [
            [148, 282],
            [362, 282],
          ],
          vars: curVars,
          outputs: [...curOutputs],
          explanation: ev.b2Desc,
        });
        toOutPath = [
          [362, 282],
          [474, 282],
          [474, 414],
          [148, 414],
          [148, 452],
        ];
      } else {
        branchIdx = 3;
        curVars = ev.b3Vars;
        if (ev.b3Output !== undefined) curOutputs.push(ev.b3Output);
        steps.push({
          lineIndex: b3Idx,
          stateKind: 'false',
          activeNodeId: 'node-b3',
          condLabel: 'Κλάδος ΑΛΛΙΩΣ',
          path: [
            [148, 282],
            [148, 372],
          ],
          vars: curVars,
          outputs: [...curOutputs],
          explanation: ev.b3Desc,
        });
        toOutPath = [
          [148, 372],
          [148, 452],
        ];
      }
    }

    const finalOutputs = [...curOutputs, ev.finalOutput(branchIdx)];
    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: toOutPath,
        vars: curVars,
        outputs: finalOutputs,
        explanation: ev.finalOutDesc(branchIdx),
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [
          [148, 452],
          [148, 510],
        ],
        vars: curVars,
        outputs: finalOutputs,
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

function buildMultiIf3Steps(
  lines: string[],
  evaluate: (values: Record<string, number>) => Multi4Eval
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const cond1Idx = findLine(lines, (t) => t.startsWith('ΑΝ '), 0);
  const c1Idx = cond1Idx + 1;
  const cond2Idx = findLine(lines, (t) => t.startsWith('ΑΛΛΙΩΣ_ΑΝ '), 0);
  const c2Idx = cond2Idx + 1;
  const cond3Idx = findLine(lines, (t) => t.startsWith('ΑΛΛΙΩΣ_ΑΝ '), 1);
  const c3Idx = cond3Idx + 1;
  const elseIdx = findLine(lines, (t) => t === 'ΑΛΛΙΩΣ', 0);
  const c4Idx = elseIdx + 1;
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const ev = evaluate(values);
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[148, 26]],
        vars: ev.initialVars,
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη εκτέλεσης της ισοδύναμης Πολλαπλής ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [
          [148, 26],
          [148, 90],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: ev.inputDesc,
      },
      {
        lineIndex: cond1Idx,
        stateKind: ev.cond1True ? 'true' : 'false',
        activeNodeId: 'node-cond1',
        condLabel: ev.cond1True ? '1η Συνθήκη: ΑΛΗΘΗΣ' : '1η Συνθήκη: ΨΕΥΔΗΣ',
        path: [
          [148, 90],
          [148, 176],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `1ος έλεγχος: ${ev.cond1Text} → ${ev.cond1True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      },
    ];

    let branchIdx: 1 | 2 | 3 | 4 = 1;
    let curVars = ev.c1Vars;
    const curOutputs: string[] = [];
    let toOutPath: Array<[number, number]>;

    if (ev.cond1True) {
      branchIdx = 1;
      curVars = ev.c1Vars;
      if (ev.c1Output !== undefined) curOutputs.push(ev.c1Output);
      steps.push({
        lineIndex: c1Idx,
        stateKind: 'true',
        activeNodeId: 'node-c1',
        condLabel: 'Κλάδος 1',
        path: [
          [148, 176],
          [362, 176],
        ],
        vars: curVars,
        outputs: [...curOutputs],
        explanation: ev.c1Desc,
      });
      toOutPath = [
        [362, 176],
        [474, 176],
        [474, 520],
        [148, 520],
        [148, 558],
      ];
    } else {
      steps.push({
        lineIndex: cond2Idx,
        stateKind: ev.cond2True ? 'true' : 'false',
        activeNodeId: 'node-cond2',
        condLabel: ev.cond2True ? '2η Συνθήκη: ΑΛΗΘΗΣ' : '2η Συνθήκη: ΨΕΥΔΗΣ',
        path: [
          [148, 176],
          [148, 282],
        ],
        vars: ev.afterInputVars,
        outputs: [],
        explanation: `2ος έλεγχος: ${ev.cond2Text} → ${ev.cond2True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
      });

      if (ev.cond2True) {
        branchIdx = 2;
        curVars = ev.c2Vars;
        if (ev.c2Output !== undefined) curOutputs.push(ev.c2Output);
        steps.push({
          lineIndex: c2Idx,
          stateKind: 'true',
          activeNodeId: 'node-c2',
          condLabel: 'Κλάδος 2',
          path: [
            [148, 282],
            [362, 282],
          ],
          vars: curVars,
          outputs: [...curOutputs],
          explanation: ev.c2Desc,
        });
        toOutPath = [
          [362, 282],
          [474, 282],
          [474, 520],
          [148, 520],
          [148, 558],
        ];
      } else {
        steps.push({
          lineIndex: cond3Idx,
          stateKind: ev.cond3True ? 'true' : 'false',
          activeNodeId: 'node-cond3',
          condLabel: ev.cond3True ? '3η Συνθήκη: ΑΛΗΘΗΣ' : '3η Συνθήκη: ΨΕΥΔΗΣ',
          path: [
            [148, 282],
            [148, 388],
          ],
          vars: ev.afterInputVars,
          outputs: [],
          explanation: `3ος έλεγχος: ${ev.cond3Text} → ${ev.cond3True ? 'ΑΛΗΘΗΣ' : 'ΨΕΥΔΗΣ'}.`,
        });

        if (ev.cond3True) {
          branchIdx = 3;
          curVars = ev.c3Vars;
          if (ev.c3Output !== undefined) curOutputs.push(ev.c3Output);
          steps.push({
            lineIndex: c3Idx,
            stateKind: 'true',
            activeNodeId: 'node-c3',
            condLabel: 'Κλάδος 3',
            path: [
              [148, 388],
              [362, 388],
            ],
            vars: curVars,
            outputs: [...curOutputs],
            explanation: ev.c3Desc,
          });
          toOutPath = [
            [362, 388],
            [474, 388],
            [474, 520],
            [148, 520],
            [148, 558],
          ];
        } else {
          branchIdx = 4;
          curVars = ev.c4Vars;
          if (ev.c4Output !== undefined) curOutputs.push(ev.c4Output);
          steps.push({
            lineIndex: c4Idx,
            stateKind: 'false',
            activeNodeId: 'node-c4',
            condLabel: 'Κλάδος ΑΛΛΙΩΣ',
            path: [
              [148, 388],
              [148, 478],
            ],
            vars: curVars,
            outputs: [...curOutputs],
            explanation: ev.c4Desc,
          });
          toOutPath = [
            [148, 478],
            [148, 558],
          ];
        }
      }
    }

    const finalOutputs = [...curOutputs, ev.finalOutput(branchIdx)];
    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: toOutPath,
        vars: curVars,
        outputs: finalOutputs,
        explanation: ev.finalOutDesc(branchIdx),
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [
          [148, 558],
          [148, 616],
        ],
        vars: curVars,
        outputs: finalOutputs,
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

// ============================================================================
// LOOP CONVERSION STEP BUILDERS (while-loop, for-loop, guarded-repeat-loop)
// ============================================================================

const WHILE_ENTRY: [number, number][] = [
  [225, 134],
  [225, 214],
];
const WHILE_BACK: [number, number][] = [
  [225, 358],
  [225, 396],
  [52, 396],
  [52, 167],
  [225, 167],
  [225, 214],
];
const WHILE_EXIT: [number, number][] = [
  [225, 214],
  [398, 214],
  [398, 418],
  [225, 418],
  [225, 458],
];

const GUARDED_BACK: [number, number][] = [
  [215, 434],
  [52, 434],
  [52, 264],
  [215, 264],
  [215, 302],
];
const GUARDED_BYPASS: [number, number][] = [
  [215, 206],
  [376, 206],
  [376, 494],
  [215, 494],
  [215, 529],
];

function buildSumForSteps(lines: string[], defaultN = 3): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const initSumIdx = findLine(lines, (t) => t.startsWith('άθρ ← 0'));
  const forIdx = findLine(lines, (t) => t.startsWith('ΓΙΑ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('άθρ ← άθρ + i'));
  const endLoopIdx = findLine(lines, (t) => t === 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ');
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? defaultN)));
    let sum = 0;
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[225, 24]],
        vars: { ν: '?', i: '?', άθρ: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού αθροίσματος με την ισοδύναμη δομή ΓΙΑ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[225, 24], [225, 78]],
        vars: { ν: n, i: '?', άθρ: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το όριο ν = ${n}.`,
      },
      {
        lineIndex: initSumIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 78], [225, 134]],
        vars: { ν: n, i: 1, άθρ: 0 },
        outputs: [],
        explanation: 'άθρ ← 0 και η ΓΙΑ αρχικοποιεί αυτόματα το i ← 1.',
      },
    ];

    let fromLoop = false;
    for (let i = 1; i <= n; i++) {
      steps.push({
        lineIndex: forIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: `Επαν. ${i}: ΑΛΗΘΗΣ`,
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation: `Έλεγχος ΓΙΑ: i = ${i} <= ${n} → ΑΛΗΘΗΣ (είσοδος στο σώμα).`,
      });
      sum += i;
      steps.push({
        lineIndex: bodyIdx,
        stateKind: 'true',
        activeNodeId: 'node-body',
        condLabel: `άθρ ← ${sum}`,
        path: [[225, 214], [225, 298]],
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation: `άθρ ← ${sum - i} + ${i} = ${sum}.`,
      });
      steps.push({
        lineIndex: endLoopIdx,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `Βήμα i ← ${i + 1}`,
        path: [[225, 298], [225, 358]],
        vars: { ν: n, i: i + 1, άθρ: sum },
        outputs: [],
        explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Η ΓΙΑ αυξάνει αυτόματα το i σε ${i + 1}.`,
      });
      fromLoop = true;
    }

    const finalI = n + 1;
    steps.push(
      {
        lineIndex: forIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i: finalI, άθρ: sum },
        outputs: [],
        explanation:
          n === 0
            ? 'i = 1 <= 0 → ΨΕΥΔΗΣ! Η ΓΙΑ εκτελέστηκε 0 φορές και τερματίζει.'
            : `i = ${finalI} <= ${n} → ΨΕΥΔΗΣ. Τερματισμός της ΓΙΑ.`,
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: WHILE_EXIT,
        vars: { ν: n, i: finalI, άθρ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το τελικό άθροισμα ${sum}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[225, 458], [225, 508]],
        vars: { ν: n, i: finalI, άθρ: sum },
        outputs: [String(sum)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildSumWhileSteps(lines: string[], defaultN = 3): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const init1Idx = inputIdx + 1;
  const init2Idx = inputIdx + 2;
  const init1IsI = lines[init1Idx]?.trim().startsWith('i ←');
  const whileIdx = findLine(lines, (t) => t.startsWith('ΟΣΟ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('άθρ ← άθρ + i'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('i ← i + 1'));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? defaultN)));
    let i = 1;
    let sum = 0;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[225, 24]],
        vars: { ν: '?', i: '?', άθρ: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη υπολογισμού αθροίσματος με την ισοδύναμη δομή ΟΣΟ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[225, 24], [225, 78]],
        vars: { ν: n, i: '?', άθρ: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το όριο ν = ${n}.`,
      },
      {
        lineIndex: init1Idx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 78], [225, 134]],
        vars: init1IsI ? { ν: n, i: 1, άθρ: '?' } : { ν: n, i: '?', άθρ: 0 },
        outputs: [],
        explanation: init1IsI ? 'i ← 1: Αρχικοποίηση μετρητή.' : 'άθρ ← 0: Μηδενισμός αθροιστή.',
      },
      {
        lineIndex: init2Idx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 134]],
        vars: { ν: n, i: 1, άθρ: 0 },
        outputs: [],
        explanation: init1IsI ? 'άθρ ← 0: Μηδενισμός αθροιστή.' : 'i ← 1: Αρχικοποίηση μετρητή.',
      },
    ];

    let fromLoop = false;
    while (i <= n) {
      steps.push({
        lineIndex: whileIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: `Επαν. ${i}: ΑΛΗΘΗΣ`,
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation: `Έλεγχος ΟΣΟ: ${i} <= ${n} → ΑΛΗΘΗΣ (είσοδος στον βρόχο).`,
      });
      sum += i;
      steps.push({
        lineIndex: bodyIdx,
        stateKind: 'true',
        activeNodeId: 'node-body',
        condLabel: `άθρ ← ${sum}`,
        path: [[225, 214], [225, 298]],
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation: `άθρ ← ${sum - i} + ${i} = ${sum}.`,
      });
      i += 1;
      steps.push({
        lineIndex: stepIdxLine,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `i ← ${i}`,
        path: [[225, 298], [225, 358]],
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation: `i ← ${i}. Επιστροφή στον έλεγχο της ΟΣΟ.`,
      });
      fromLoop = true;
    }

    steps.push(
      {
        lineIndex: whileIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, άθρ: sum },
        outputs: [],
        explanation:
          n === 0
            ? '1 <= 0 → ΨΕΥΔΗΣ από την αρχή! Η ΟΣΟ εκτελείται 0 φορές (άθρ = 0).'
            : `${i} <= ${n} → ΨΕΥΔΗΣ. Τερματισμός βρόχου ΟΣΟ.`,
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: WHILE_EXIT,
        vars: { ν: n, i, άθρ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το άθροισμα ${sum}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[225, 458], [225, 508]],
        vars: { ν: n, i, άθρ: sum },
        outputs: [String(sum)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildSumGuardedRepeatSteps(
  lines: string[],
  defaultN = 3
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const init1Idx = inputIdx + 1;
  const init2Idx = inputIdx + 2;
  const init1IsI = lines[init1Idx]?.trim().startsWith('i ←');
  const guardIdx = findLine(lines, (t) => t.startsWith('ΑΝ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('άθρ ← άθρ + i'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('i ← i + 1'));
  const repeatCondIdx = findLine(lines, (t) => t.startsWith('ΜΕΧΡΙΣ_ΟΤΟΥ '));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(5, Math.trunc(values.ν ?? defaultN)));
    let i = 1;
    let sum = 0;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[215, 23]],
        vars: { ν: '?', i: '?', άθρ: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Έναρξη της ισοδύναμης ΜΕΧΡΙΣ_ΟΤΟΥ με προστατευτική ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[215, 23], [215, 75]],
        vars: { ν: n, i: '?', άθρ: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
      },
      {
        lineIndex: init1Idx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[215, 75], [215, 130]],
        vars: init1IsI ? { ν: n, i: 1, άθρ: '?' } : { ν: n, i: '?', άθρ: 0 },
        outputs: [],
        explanation: init1IsI ? 'i ← 1: Αρχικοποίηση μετρητή.' : 'άθρ ← 0: Μηδενισμός αθροιστή.',
      },
      {
        lineIndex: init2Idx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[215, 130]],
        vars: { ν: n, i: 1, άθρ: 0 },
        outputs: [],
        explanation: init1IsI ? 'άθρ ← 0: Μηδενισμός αθροιστή.' : 'i ← 1: Αρχικοποίηση μετρητή.',
      },
    ];

    const entersLoop = i <= n;
    steps.push({
      lineIndex: guardIdx,
      stateKind: entersLoop ? 'true' : 'false',
      activeNodeId: 'node-guard',
      condLabel: entersLoop ? 'Προστασία ΑΝ: ΑΛΗΘΗΣ' : 'Προστασία ΑΝ: ΨΕΥΔΗΣ',
      path: [[215, 130], [215, 206]],
      vars: { ν: n, i, άθρ: sum },
      outputs: [],
      explanation: entersLoop
        ? `Προστατευτική ΑΝ: ${i} <= ${n} → ΑΛΗΘΗΣ. Είσοδος στη ΜΕΧΡΙΣ_ΟΤΟΥ.`
        : `Προστατευτική ΑΝ: ${i} <= ${n} → ΨΕΥΔΗΣ! Η ΜΕΧΡΙΣ_ΟΤΟΥ παρακάμπτεται (0 επαναλήψεις).`,
    });

    if (entersLoop) {
      let fromLoop = false;
      while (true) {
        sum += i;
        steps.push({
          lineIndex: bodyIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `άθρ ← ${sum}`,
          path: fromLoop ? GUARDED_BACK : [[215, 206], [215, 302]],
          vars: { ν: n, i, άθρ: sum },
          outputs: [],
          explanation: `άθρ ← ${sum - i} + ${i} = ${sum}.`,
        });
        i += 1;
        steps.push({
          lineIndex: stepIdxLine,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i}`,
          path: [[215, 302], [215, 360]],
          vars: { ν: n, i, άθρ: sum },
          outputs: [],
          explanation: `i ← ${i}.`,
        });
        const stop = i > n;
        steps.push({
          lineIndex: repeatCondIdx,
          stateKind: stop ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΑΛΗΘΗΣ' : 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΨΕΥΔΗΣ',
          path: [[215, 360], [215, 434]],
          vars: { ν: n, i, άθρ: sum },
          outputs: [],
          explanation: stop
            ? `Έλεγχος τερματισμού: ${i} > ${n} → ΑΛΗΘΗΣ! Έξοδος από τον βρόχο.`
            : `Έλεγχος τερματισμού: ${i} > ${n} → ΨΕΥΔΗΣ. Επιστροφή για νέα επανάληψη.`,
        });
        fromLoop = true;
        if (stop) break;
      }
    }

    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: entersLoop ? [[215, 434], [215, 529]] : GUARDED_BYPASS,
        vars: { ν: n, i, άθρ: sum },
        outputs: [String(sum)],
        explanation: `ΓΡΑΨΕ άθρ: Εμφανίζεται το άθροισμα ${sum}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[215, 529], [215, 575]],
        vars: { ν: n, i, άθρ: sum },
        outputs: [String(sum)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildFactorialForSteps(lines: string[]): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const initPIdx = findLine(lines, (t) => t.startsWith('π ← 1'));
  const forIdx = findLine(lines, (t) => t.startsWith('ΓΙΑ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('π ← π * i'));
  const endLoopIdx = findLine(lines, (t) => t === 'ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ');
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(6, Math.trunc(values.ν ?? 4)));
    let p = 1;
    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[225, 24]],
        vars: { ν: '?', i: '?', π: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Υπολογισμός ν! με την ισοδύναμη δομή ΓΙΑ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[225, 24], [225, 78]],
        vars: { ν: n, i: '?', π: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
      },
      {
        lineIndex: initPIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 78], [225, 134]],
        vars: { ν: n, i: 1, π: 1 },
        outputs: [],
        explanation: 'π ← 1 και η ΓΙΑ αρχικοποιεί αυτόματα το i ← 1.',
      },
    ];

    let fromLoop = false;
    for (let i = 1; i <= n; i++) {
      steps.push({
        lineIndex: forIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: `Επαν. ${i}: ΑΛΗΘΗΣ`,
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `Έλεγχος ΓΙΑ: i = ${i} <= ${n} → ΑΛΗΘΗΣ.`,
      });
      const prevP = p;
      p *= i;
      steps.push({
        lineIndex: bodyIdx,
        stateKind: 'true',
        activeNodeId: 'node-body',
        condLabel: `π ← ${p}`,
        path: [[225, 214], [225, 298]],
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `π ← ${prevP} * ${i} = ${p}.`,
      });
      steps.push({
        lineIndex: endLoopIdx,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `Βήμα i ← ${i + 1}`,
        path: [[225, 298], [225, 358]],
        vars: { ν: n, i: i + 1, π: p },
        outputs: [],
        explanation: `ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ: Αυτόματη αύξηση i ← ${i + 1}.`,
      });
      fromLoop = true;
    }

    const finalI = n + 1;
    steps.push(
      {
        lineIndex: forIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i: finalI, π: p },
        outputs: [],
        explanation:
          n === 0
            ? 'i = 1 <= 0 → ΨΕΥΔΗΣ! Η ΓΙΑ εκτελείται 0 φορές και δίνει 0! = 1.'
            : `i = ${finalI} <= ${n} → ΨΕΥΔΗΣ. Τερματισμός.`,
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: WHILE_EXIT,
        vars: { ν: n, i: finalI, π: p },
        outputs: [String(p)],
        explanation: `ΓΡΑΨΕ π: Εμφανίζεται το ${n}! = ${p}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[225, 458], [225, 508]],
        vars: { ν: n, i: finalI, π: p },
        outputs: [String(p)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildFactorialWhileSteps(lines: string[]): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const initPIdx = findLine(lines, (t) => t.startsWith('π ← 1'));
  const initIIdx = findLine(lines, (t) => t.startsWith('i ← 1'));
  const whileIdx = findLine(lines, (t) => t.startsWith('ΟΣΟ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('π ← π * i'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('i ← i + 1'));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(6, Math.trunc(values.ν ?? 4)));
    let p = 1;
    let i = 1;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[225, 24]],
        vars: { ν: '?', i: '?', π: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Υπολογισμός ν! με την ισοδύναμη δομή ΟΣΟ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[225, 24], [225, 78]],
        vars: { ν: n, i: '?', π: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
      },
      {
        lineIndex: initPIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 78], [225, 134]],
        vars: { ν: n, i: '?', π: 1 },
        outputs: [],
        explanation: 'π ← 1: Αρχικοποίηση γινομένου στο 1.',
      },
      {
        lineIndex: initIIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 134]],
        vars: { ν: n, i: 1, π: 1 },
        outputs: [],
        explanation: 'i ← 1: Αρχικοποίηση μετρητή στο 1.',
      },
    ];

    let fromLoop = false;
    while (i <= n) {
      steps.push({
        lineIndex: whileIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: `Επαν. ${i}: ΑΛΗΘΗΣ`,
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `Έλεγχος ΟΣΟ: ${i} <= ${n} → ΑΛΗΘΗΣ.`,
      });
      const prevP = p;
      p *= i;
      steps.push({
        lineIndex: bodyIdx,
        stateKind: 'true',
        activeNodeId: 'node-body',
        condLabel: `π ← ${p}`,
        path: [[225, 214], [225, 298]],
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `π ← ${prevP} * ${i} = ${p}.`,
      });
      i += 1;
      steps.push({
        lineIndex: stepIdxLine,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `i ← ${i}`,
        path: [[225, 298], [225, 358]],
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `i ← ${i}. Επιστροφή στον έλεγχο της ΟΣΟ.`,
      });
      fromLoop = true;
    }

    steps.push(
      {
        lineIndex: whileIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { ν: n, i, π: p },
        outputs: [],
        explanation: `${i} <= ${n} → ΨΕΥΔΗΣ. Τερματισμός της ΟΣΟ.`,
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: WHILE_EXIT,
        vars: { ν: n, i, π: p },
        outputs: [String(p)],
        explanation: `ΓΡΑΨΕ π: Εμφανίζεται το ${n}! = ${p}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[225, 458], [225, 508]],
        vars: { ν: n, i, π: p },
        outputs: [String(p)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildFactorialGuardedRepeatSteps(
  lines: string[]
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const initPIdx = findLine(lines, (t) => t.startsWith('π ← 1'));
  const initIIdx = findLine(lines, (t) => t.startsWith('i ← 1'));
  const guardIdx = findLine(lines, (t) => t.startsWith('ΑΝ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('π ← π * i'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('i ← i + 1'));
  const repeatCondIdx = findLine(lines, (t) => t.startsWith('ΜΕΧΡΙΣ_ΟΤΟΥ '));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const n = Math.max(0, Math.min(6, Math.trunc(values.ν ?? 4)));
    let p = 1;
    let i = 1;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[215, 23]],
        vars: { ν: '?', i: '?', π: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Υπολογισμός ν! με ΜΕΧΡΙΣ_ΟΤΟΥ και προστατευτική ΑΝ.',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[215, 23], [215, 75]],
        vars: { ν: n, i: '?', π: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ ν: Εισάγεται το ν = ${n}.`,
      },
      {
        lineIndex: initPIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[215, 75], [215, 130]],
        vars: { ν: n, i: '?', π: 1 },
        outputs: [],
        explanation: 'π ← 1: Αρχικοποίηση γινομένου.',
      },
      {
        lineIndex: initIIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[215, 130]],
        vars: { ν: n, i: 1, π: 1 },
        outputs: [],
        explanation: 'i ← 1: Αρχικοποίηση μετρητή.',
      },
    ];

    const entersLoop = i <= n;
    steps.push({
      lineIndex: guardIdx,
      stateKind: entersLoop ? 'true' : 'false',
      activeNodeId: 'node-guard',
      condLabel: entersLoop ? 'Προστασία ΑΝ: ΑΛΗΘΗΣ' : 'Προστασία ΑΝ: ΨΕΥΔΗΣ',
      path: [[215, 130], [215, 206]],
      vars: { ν: n, i, π: p },
      outputs: [],
      explanation: entersLoop
        ? `Προστατευτική ΑΝ: ${i} <= ${n} → ΑΛΗΘΗΣ. Είσοδος στη ΜΕΧΡΙΣ_ΟΤΟΥ.`
        : `Προστατευτική ΑΝ: ${i} <= ${n} → ΨΕΥΔΗΣ! Παράκαμψη βρόχου (0! = 1).`,
    });

    if (entersLoop) {
      let fromLoop = false;
      while (true) {
        const prevP = p;
        p *= i;
        steps.push({
          lineIndex: bodyIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: `π ← ${p}`,
          path: fromLoop ? GUARDED_BACK : [[215, 206], [215, 302]],
          vars: { ν: n, i, π: p },
          outputs: [],
          explanation: `π ← ${prevP} * ${i} = ${p}.`,
        });
        i += 1;
        steps.push({
          lineIndex: stepIdxLine,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `i ← ${i}`,
          path: [[215, 302], [215, 360]],
          vars: { ν: n, i, π: p },
          outputs: [],
          explanation: `i ← ${i}.`,
        });
        const stop = i > n;
        steps.push({
          lineIndex: repeatCondIdx,
          stateKind: stop ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΑΛΗΘΗΣ' : 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΨΕΥΔΗΣ',
          path: [[215, 360], [215, 434]],
          vars: { ν: n, i, π: p },
          outputs: [],
          explanation: stop
            ? `${i} > ${n} → ΑΛΗΘΗΣ! Έξοδος από τον βρόχο.`
            : `${i} > ${n} → ΨΕΥΔΗΣ. Συνέχεια επόμενης επανάληψης.`,
        });
        fromLoop = true;
        if (stop) break;
      }
    }

    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: entersLoop ? [[215, 434], [215, 529]] : GUARDED_BYPASS,
        vars: { ν: n, i, π: p },
        outputs: [String(p)],
        explanation: `ΓΡΑΨΕ π: Εμφανίζεται το ${n}! = ${p}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[215, 529], [215, 575]],
        vars: { ν: n, i, π: p },
        outputs: [String(p)],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildBoatGuardedRepeatSteps(
  lines: string[]
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const inputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const prepIdx = findLine(lines, (t) => t.startsWith('σα ← 0'));
  const guardIdx = findLine(lines, (t) => t.startsWith('ΑΝ '));
  const bodyIdx = findLine(lines, (t) => t.startsWith('σα ← σα + αυτ'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('δρ ← δρ + 1'));
  const repeatCondIdx = findLine(lines, (t) => t.startsWith('ΜΕΧΡΙΣ_ΟΤΟΥ '));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const a = Math.max(5, Math.min(20, Math.trunc(values.αυτ ?? 10)));
    const m = Math.max(10, Math.min(30, Math.trunc(values.μοτο ?? 15)));
    let sa = 0;
    let sm = 0;
    let trips = 0;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[215, 23]],
        vars: { αυτ: '?', μοτο: '?', σα: '?', σμ: '?', δρ: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Ισοδύναμη ΜΕΧΡΙΣ_ΟΤΟΥ με συνθήκη τερματισμού (>) Ή (>).',
      },
      {
        lineIndex: inputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: 'Είσοδος',
        path: [[215, 23], [215, 75]],
        vars: { αυτ: a, μοτο: m, σα: '?', σμ: '?', δρ: '?' },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ αυτ = ${a}, μοτο = ${m}.`,
      },
      {
        lineIndex: prepIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[215, 75], [215, 130]],
        vars: { αυτ: a, μοτο: m, σα: 0, σμ: 0, δρ: 0 },
        outputs: [],
        explanation: 'Μηδενισμός αθροιστών σα ← 0, σμ ← 0 και μετρητή δρ ← 0.',
      },
    ];

    const enters = a <= 30 && m <= 50;
    steps.push({
      lineIndex: guardIdx,
      stateKind: enters ? 'true' : 'false',
      activeNodeId: 'node-guard',
      condLabel: enters ? 'Προστασία ΑΝ: ΑΛΗΘΗΣ' : 'Προστασία ΑΝ: ΨΕΥΔΗΣ',
      path: [[215, 130], [215, 206]],
      vars: { σα: sa, σμ: sm, δρ: trips },
      outputs: [],
      explanation: enters
        ? `${a} <= 30 ΚΑΙ ${m} <= 50 → ΑΛΗΘΗΣ. Είσοδος στη ΜΕΧΡΙΣ_ΟΤΟΥ.`
        : `Η 1η ομάδα υπερβαίνει τη χωρητικότητα → ΨΕΥΔΗΣ (0 κύματα).`,
    });

    if (enters) {
      let fromLoop = false;
      while (trips < 10) {
        sa += a;
        sm += m;
        steps.push({
          lineIndex: bodyIdx,
          stateKind: 'neutral',
          activeNodeId: 'node-body',
          condLabel: 'Ενημέρωση φορτίου',
          path: fromLoop ? GUARDED_BACK : [[215, 206], [215, 302]],
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [],
          explanation: `σα ← ${sa}, σμ ← ${sm}.`,
        });
        trips += 1;
        steps.push({
          lineIndex: stepIdxLine,
          stateKind: 'neutral',
          activeNodeId: 'node-step',
          condLabel: `δρ ← ${trips}`,
          path: [[215, 302], [215, 360]],
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [],
          explanation: `δρ ← ${trips}.`,
        });
        const stop = sa + a > 30 || sm + m > 50;
        steps.push({
          lineIndex: repeatCondIdx,
          stateKind: stop ? 'true' : 'false',
          activeNodeId: 'node-cond',
          condLabel: stop ? 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΑΛΗΘΗΣ' : 'ΜΕΧΡΙΣ_ΟΤΟΥ: ΨΕΥΔΗΣ',
          path: [[215, 360], [215, 434]],
          vars: { σα: sa, σμ: sm, δρ: trips },
          outputs: [],
          explanation: stop
            ? `(${sa + a} > 30) Ή (${sm + m} > 50) → ΑΛΗΘΗΣ! Γέμισε έστω ένα όριο, έξοδος.`
            : `(${sa + a} > 30) Ή (${sm + m} > 50) → ΨΕΥΔΗΣ. Χωράει κι άλλη ομάδα.`,
        });
        fromLoop = true;
        if (stop) break;
      }
    }

    steps.push(
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος',
        path: enters ? [[215, 434], [215, 529]] : GUARDED_BYPASS,
        vars: { σα: sa, σμ: sm, δρ: trips },
        outputs: [`${trips} ${sa} ${sm}`],
        explanation: `ΓΡΑΨΕ ${trips}, ${sa}, ${sm}: Επιβιβάστηκαν ${trips} ομάδες (${sa} αυτ., ${sm} μοτο).`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[215, 529], [215, 575]],
        vars: { σα: sa, σμ: sm, δρ: trips },
        outputs: [`${trips} ${sa} ${sm}`],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );
    return steps;
  };
}

function buildValidRangeWhileSteps(
  lines: string[]
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const firstInputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '), 0);
  const prepIdx = findLine(lines, (t) => t.startsWith('προσπάθειες ← 1'));
  const whileIdx = findLine(lines, (t) => t.startsWith('ΟΣΟ '));
  const bodyInputIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '), 1);
  const stepIdxLine = findLine(lines, (t) => t.startsWith('προσπάθειες ← προσπάθειες + 1'));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  return (values) => {
    const startB = Math.trunc(values.αρχ_β ?? -4);
    const inputs =
      startB < 0
        ? [startB, 25, 14]
        : startB > 20
          ? [startB, -2, 17]
          : [startB];

    let curB = inputs[0];
    let attempts = 1;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[225, 24]],
        vars: { β: '?', προσπάθειες: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Έλεγχος εγκυρότητας με προκαταρκτική ανάγνωση και βρόχο ΟΣΟ.',
      },
      {
        lineIndex: firstInputIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-input',
        condLabel: '1η Είσοδος',
        path: [[225, 24], [225, 78]],
        vars: { β: curB, προσπάθειες: '?' },
        outputs: [],
        explanation: `Προκαταρκτική ΔΙΑΒΑΣΕ β: Εισάγεται το ${curB}.`,
      },
      {
        lineIndex: prepIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[225, 78], [225, 134]],
        vars: { β: curB, προσπάθειες: 1 },
        outputs: [],
        explanation: 'προσπάθειες ← 1: Έγινε ήδη η 1η προσπάθεια εισαγωγής.',
      },
    ];

    let idx = 0;
    let fromLoop = false;
    while ((curB < 0 || curB > 20) && idx + 1 < inputs.length) {
      steps.push({
        lineIndex: whileIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: 'ΟΣΟ: ΑΛΗΘΗΣ (Άκυρος)',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [],
        explanation: `(${curB} < 0) Ή (${curB} > 20) → ΑΛΗΘΗΣ! Εκτός [0..20], απαιτείται νέα ανάγνωση.`,
      });
      idx += 1;
      curB = inputs[idx];
      steps.push({
        lineIndex: bodyInputIdx,
        stateKind: 'true',
        activeNodeId: 'node-body',
        condLabel: `Νέο β = ${curB}`,
        path: [[225, 214], [225, 298]],
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ β: Ο χρήστης πληκτρολογεί ${curB}.`,
      });
      attempts += 1;
      steps.push({
        lineIndex: stepIdxLine,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `προσπάθειες ← ${attempts}`,
        path: [[225, 298], [225, 358]],
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [],
        explanation: `προσπάθειες ← ${attempts}. Επιστροφή στον έλεγχο ΟΣΟ.`,
      });
      fromLoop = true;
    }

    steps.push(
      {
        lineIndex: whileIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'ΟΣΟ: ΨΕΥΔΗΣ (Έγκυρος!)',
        path: fromLoop ? WHILE_BACK : WHILE_ENTRY,
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [],
        explanation: `(${curB} < 0) Ή (${curB} > 20) → ΨΕΥΔΗΣ! Ο βαθμός ${curB} είναι έγκυρος, έξοδος.`,
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: WHILE_EXIT,
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [`${curB} ${attempts}`],
        explanation: `ΓΡΑΨΕ ${curB}, ${attempts}: Ο έγκυρος βαθμός ${curB} έγινε δεκτός σε ${attempts} ${attempts === 1 ? 'προσπάθεια' : 'προσπάθειες'}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[225, 458], [225, 508]],
        vars: { β: curB, προσπάθειες: attempts },
        outputs: [`${curB} ${attempts}`],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

function buildMaxCountWhileSteps(
  lines: string[]
): (values: Record<string, number>) => SimStep[] {
  const startIdx = findLine(lines, (t) => t === 'ΑΡΧΗ');
  const prepIdx = findLine(lines, (t) => t.startsWith('max ←'));
  const whileIdx = findLine(lines, (t) => t.startsWith('ΟΣΟ '));
  const readIdx = findLine(lines, (t) => t.startsWith('ΔΙΑΒΑΣΕ '));
  const ifIdx = findLine(lines, (t) => t.startsWith('ΑΝ '));
  const newMaxLine = findLine(lines, (t) => t.startsWith('max ← x'));
  const elifIdx = findLine(lines, (t) => t.startsWith('ΑΛΛΙΩΣ_ΑΝ '));
  const tieLine = findLine(lines, (t) => t.startsWith('πλ ← πλ + 1'));
  const stepIdxLine = findLine(lines, (t) => t.startsWith('i ← i + 1'));
  const outIdx = findLastLine(lines, (t) => t.startsWith('ΓΡΑΨΕ '));
  const endIdx = lines.length - 1;

  const ENTRY: [number, number][] = [[185, 70], [185, 140]];
  const BACK: [number, number][] = [
    [185, 476],
    [185, 516],
    [42, 516],
    [42, 100],
    [185, 100],
    [185, 140],
  ];

  return (values) => {
    const top = Math.trunc(values.κορυφή ?? 18);
    const data =
      top === 20
        ? [14, 17, 20, 15, 19, 18]
        : top === 16
          ? [12, 16, 14, 16, 11, 15]
          : [14, 18, 12, 18, 15, 18];
    let maxVal = -1;
    let cnt = 0;

    const steps: SimStep[] = [
      {
        lineIndex: startIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-start',
        condLabel: 'Συνθήκη: Αναμονή',
        path: [[185, 22]],
        vars: { i: '?', x: '?', max: '?', πλ: '?' },
        outputs: [],
        explanation: 'ΑΡΧΗ: Εύρεση μεγίστου και πλήθους εμφανίσεων με ισοδύναμη ΟΣΟ.',
      },
      {
        lineIndex: prepIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-prep',
        condLabel: 'Αρχικοποίηση',
        path: [[185, 22], [185, 70]],
        vars: { i: 1, x: '?', max: -1, πλ: 0 },
        outputs: [],
        explanation: 'Αρχικοποίηση max ← -1, πλ ← 0 και μετρητή i ← 1.',
      },
    ];

    let fromLoop = false;
    for (let i = 1; i <= data.length; i++) {
      const x = data[i - 1];
      steps.push({
        lineIndex: whileIdx,
        stateKind: 'true',
        activeNodeId: 'node-cond',
        condLabel: `Επαν. ${i}: i <= 6 ΑΛΗΘΗΣ`,
        path: fromLoop ? BACK : ENTRY,
        vars: { i, x: i === 1 ? '?' : data[i - 2], max: maxVal, πλ: cnt },
        outputs: [],
        explanation: `Έλεγχος ΟΣΟ: i = ${i} <= 6 → ΑΛΗΘΗΣ. Είσοδος στο σώμα.`,
      });

      steps.push({
        lineIndex: readIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-proc1',
        condLabel: `ΔΙΑΒΑΣΕ x (${x})`,
        path: [[185, 140], [185, 204]],
        vars: { i, x, max: maxVal, πλ: cnt },
        outputs: [],
        explanation: `ΔΙΑΒΑΣΕ x: Είσοδος της ${i}ης τιμής x = ${x}.`,
      });

      let stepPath: [number, number][];
      if (x > maxVal) {
        steps.push({
          lineIndex: ifIdx,
          stateKind: 'true',
          activeNodeId: 'node-cond2',
          condLabel: `${x} > ${maxVal} (ΑΛΗΘΗΣ)`,
          path: [[185, 204], [185, 284]],
          vars: { i, x, max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `ΑΝ x > max: ${x} > ${maxVal} → ΑΛΗΘΗΣ.`,
        });
        maxVal = x;
        cnt = 1;
        steps.push({
          lineIndex: newMaxLine,
          stateKind: 'true',
          activeNodeId: 'node-true',
          condLabel: `max ← ${maxVal}, πλ ← 1`,
          path: [[185, 284], [342, 284]],
          vars: { i, x, max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `Νέο μέγιστο: max ← ${maxVal} και πλ ← 1.`,
        });
        stepPath = [[342, 284], [416, 284], [416, 438], [185, 438], [185, 476]];
      } else {
        steps.push({
          lineIndex: ifIdx,
          stateKind: 'false',
          activeNodeId: 'node-cond2',
          condLabel: `${x} > ${maxVal} (ΨΕΥΔΗΣ)`,
          path: [[185, 204], [185, 284]],
          vars: { i, x, max: maxVal, πλ: cnt },
          outputs: [],
          explanation: `ΑΝ x > max: ${x} > ${maxVal} → ΨΕΥΔΗΣ. Έλεγχος ισοφάρισης.`,
        });
        if (x === maxVal) {
          steps.push({
            lineIndex: elifIdx,
            stateKind: 'true',
            activeNodeId: 'node-cond3',
            condLabel: `${x} = ${maxVal} (ΑΛΗΘΗΣ)`,
            path: [[185, 284], [185, 378]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `ΑΛΛΙΩΣ_ΑΝ x = max: ${x} = ${maxVal} → ΑΛΗΘΗΣ.`,
          });
          cnt += 1;
          steps.push({
            lineIndex: tieLine,
            stateKind: 'true',
            activeNodeId: 'node-c2',
            condLabel: `πλ ← ${cnt}`,
            path: [[185, 378], [342, 378]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `Ισοφάριση μεγίστου! Αύξηση πλ ← ${cnt}.`,
          });
          stepPath = [[342, 378], [416, 378], [416, 438], [185, 438], [185, 476]];
        } else {
          steps.push({
            lineIndex: elifIdx,
            stateKind: 'false',
            activeNodeId: 'node-cond3',
            condLabel: `${x} = ${maxVal} (ΨΕΥΔΗΣ)`,
            path: [[185, 284], [185, 378]],
            vars: { i, x, max: maxVal, πλ: cnt },
            outputs: [],
            explanation: `ΑΛΛΙΩΣ_ΑΝ x = max: ${x} = ${maxVal} → ΨΕΥΔΗΣ. Καμία μεταβολή.`,
          });
          stepPath = [[185, 378], [185, 476]];
        }
      }

      steps.push({
        lineIndex: stepIdxLine,
        stateKind: 'true',
        activeNodeId: 'node-step',
        condLabel: `i ← ${i + 1}`,
        path: stepPath,
        vars: { i: i + 1, x, max: maxVal, πλ: cnt },
        outputs: [],
        explanation: `i ← ${i + 1}. Επιστροφή στον έλεγχο ΟΣΟ.`,
      });
      fromLoop = true;
    }

    steps.push(
      {
        lineIndex: whileIdx,
        stateKind: 'false',
        activeNodeId: 'node-cond',
        condLabel: 'Συνθήκη: ΨΕΥΔΗΣ',
        path: BACK,
        vars: { i: 7, x: data[5], max: maxVal, πλ: cnt },
        outputs: [],
        explanation: 'i = 7 <= 6 → ΨΕΥΔΗΣ. Ολοκλήρωση βρόχου ΟΣΟ.',
      },
      {
        lineIndex: outIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-out',
        condLabel: 'Έξοδος Βρόχου',
        path: [[185, 140], [444, 140], [444, 538], [185, 538], [185, 574]],
        vars: { i: 7, max: maxVal, πλ: cnt },
        outputs: [`${maxVal} ${cnt}`],
        explanation: `ΓΡΑΨΕ ${maxVal}, ${cnt}: Το μέγιστο ${maxVal} εμφανίστηκε ${cnt} ${cnt === 1 ? 'φορά' : 'φορές'}.`,
      },
      {
        lineIndex: endIdx,
        stateKind: 'neutral',
        activeNodeId: 'node-end',
        condLabel: 'ΤΕΛΟΣ',
        path: [[185, 574], [185, 624]],
        vars: { i: 7, max: maxVal, πλ: cnt },
        outputs: [`${maxVal} ${cnt}`],
        explanation: 'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ: Ολοκληρώθηκε η εκτέλεση.',
      }
    );

    return steps;
  };
}

// ============================================================================
// REGISTRY: ATTACHES LIVE buildSteps TO EVERY SELECTION & LOOP CONVERSION
// ============================================================================

type StepFactory = (conv: LoopConversion) => (values: Record<string, number>) => SimStep[];

const CONVERSION_STEP_FACTORIES: Record<string, StepFactory> = {
  // ---------------- COMPOUND-IF ----------------
  'even-odd::2 Απλά ΑΝ': (conv) =>
    buildDoubleSimpleIfSteps(conv.lines, (values) => {
      const a = Math.trunc(values.α ?? 8);
      const isEven = a % 2 === 0;
      return {
        initialVars: { α: '?' },
        afterInputVars: { α: a },
        inputDesc: `ΔΙΑΒΑΣΕ α: Η μεταβλητή α παίρνει την τιμή ${a}.`,
        cond1: {
          matched: isEven,
          condText: `${a} MOD 2 = 0`,
          actionDesc: "ΓΡΑΨΕ 'Άρτιος': Εμφανίζεται στην οθόνη η λέξη Άρτιος.",
          varsAfter: { α: a },
          branchOutput: 'Άρτιος',
        },
        cond2: {
          matched: !isEven,
          condText: `${a} MOD 2 <> 0`,
          actionDesc: "ΓΡΑΨΕ 'Περιττός': Εμφανίζεται στην οθόνη η λέξη Περιττός.",
          varsAfter: { α: a },
          branchOutput: 'Περιττός',
        },
        finalOutput: 'Τέλος',
        finalOutDesc: "ΓΡΑΨΕ 'Τέλος': Εμφανίζεται η τελική ένδειξη.",
      };
    }),

  'even-odd::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const a = Math.trunc(values.α ?? 8);
      const rem = a % 2;
      const isEven = rem === 0;
      return {
        initialVars: { α: '?' },
        afterInputVars: { α: a },
        inputDesc: `ΔΙΑΒΑΣΕ α: α = ${a}.`,
        switchExprDesc: `α MOD 2 = ${rem}`,
        branches: [
          {
            caseLabel: '0',
            matched: isEven,
            actionDesc: "ΓΡΑΨΕ 'Άρτιος': Εμφανίζεται η λέξη Άρτιος.",
            varsAfter: { α: a },
            branchOutput: 'Άρτιος',
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: !isEven,
            actionDesc: "ΓΡΑΨΕ 'Περιττός': Εμφανίζεται η λέξη Περιττός.",
            varsAfter: { α: a },
            branchOutput: 'Περιττός',
          },
        ],
        finalOutput: 'Τέλος',
        finalOutDesc: "ΓΡΑΨΕ 'Τέλος': Εμφανίζεται η τελική ένδειξη.",
      };
    }),

  'pass-fail::2 Απλά ΑΝ': (conv) =>
    buildDoubleSimpleIfSteps(conv.lines, (values) => {
      const g = values.βαθμός ?? 14.5;
      const pass = g >= 10;
      return {
        initialVars: { βαθμός: '?' },
        afterInputVars: { βαθμός: g },
        inputDesc: `ΔΙΑΒΑΣΕ βαθμός: βαθμός = ${g}.`,
        cond1: {
          matched: pass,
          condText: `${g} >= 10`,
          actionDesc: "ΓΡΑΨΕ 'Προάγεται'.",
          varsAfter: { βαθμός: g },
          branchOutput: 'Προάγεται',
        },
        cond2: {
          matched: !pass,
          condText: `${g} < 10`,
          actionDesc: "ΓΡΑΨΕ 'Απορρίπτεται'.",
          varsAfter: { βαθμός: g },
          branchOutput: 'Απορρίπτεται',
        },
        finalOutput: String(g),
        finalOutDesc: `ΓΡΑΨΕ βαθμός: Εμφανίζεται ο βαθμός ${g}.`,
      };
    }),

  'pass-fail::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const g = values.βαθμός ?? 14.5;
      const pass = g >= 10;
      return {
        initialVars: { βαθμός: '?' },
        afterInputVars: { βαθμός: g },
        inputDesc: `ΔΙΑΒΑΣΕ βαθμός: βαθμός = ${g}.`,
        switchExprDesc: `βαθμός = ${g}`,
        branches: [
          {
            caseLabel: '>= 10',
            matched: pass,
            actionDesc: "ΓΡΑΨΕ 'Προάγεται'.",
            varsAfter: { βαθμός: g },
            branchOutput: 'Προάγεται',
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: !pass,
            actionDesc: "ΓΡΑΨΕ 'Απορρίπτεται'.",
            varsAfter: { βαθμός: g },
            branchOutput: 'Απορρίπτεται',
          },
        ],
        finalOutput: String(g),
        finalOutDesc: `ΓΡΑΨΕ βαθμός: Εμφανίζεται ο βαθμός ${g}.`,
      };
    }),

  'max-two::2 Απλά ΑΝ': (conv) =>
    buildDoubleSimpleIfSteps(conv.lines, (values) => {
      const a = values.α ?? 12;
      const b = values.β ?? 7;
      const aGreater = a > b;
      const maxVal = aGreater ? a : b;
      return {
        initialVars: { α: '?', β: '?', μεγ: '?' },
        afterInputVars: { α: a, β: b, μεγ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ α, β: α = ${a}, β = ${b}.`,
        cond1: {
          matched: aGreater,
          condText: `${a} > ${b}`,
          actionDesc: `μεγ ← ${a}.`,
          varsAfter: { α: a, β: b, μεγ: a },
        },
        cond2: {
          matched: !aGreater,
          condText: `${a} <= ${b}`,
          actionDesc: `μεγ ← ${b}.`,
          varsAfter: { α: a, β: b, μεγ: b },
        },
        finalOutput: String(maxVal),
        finalOutDesc: `ΓΡΑΨΕ μεγ: Εμφανίζεται ο μεγαλύτερος αριθμός ${maxVal}.`,
      };
    }),

  'leap-year::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const y = Math.trunc(values.έτος ?? 2024);
      const c1 = y % 400 === 0;
      const c2 = y % 100 === 0;
      const c3 = y % 4 === 0;
      return {
        initialVars: { έτος: '?' },
        afterInputVars: { έτος: y },
        inputDesc: `ΔΙΑΒΑΣΕ έτος: έτος = ${y}.`,
        cond1Text: `${y} MOD 400 = 0`,
        cond1True: c1,
        c1Desc: "ΓΡΑΨΕ 'Δίσεκτο' (διαιρείται με 400).",
        c1Vars: { έτος: y },
        c1Output: 'Δίσεκτο',
        cond2Text: `${y} MOD 100 = 0`,
        cond2True: c2,
        c2Desc: "ΓΡΑΨΕ 'Κανονικό' (αιώνας που δεν διαιρείται με 400).",
        c2Vars: { έτος: y },
        c2Output: 'Κανονικό',
        cond3Text: `${y} MOD 4 = 0`,
        cond3True: c3,
        c3Desc: "ΓΡΑΨΕ 'Δίσεκτο' (διαιρείται με 4).",
        c3Vars: { έτος: y },
        c3Output: 'Δίσεκτο',
        c4Desc: "ΓΡΑΨΕ 'Κανονικό' (δεν διαιρείται με 4).",
        c4Vars: { έτος: y },
        c4Output: 'Κανονικό',
        finalOutput: () => 'Τέλος',
        finalOutDesc: () => "ΓΡΑΨΕ 'Τέλος'.",
      };
    }),

  'div-by-zero::2 Απλά ΑΝ': (conv) =>
    buildDoubleSimpleIfSteps(conv.lines, (values) => {
      const a = values.α ?? 20;
      const b = values.β ?? 4;
      const nonZero = b !== 0;
      const q = nonZero ? round2(a / b) : 0;
      return {
        initialVars: { α: '?', β: '?' },
        afterInputVars: { α: a, β: b },
        inputDesc: `ΔΙΑΒΑΣΕ α, β: α = ${a}, β = ${b}.`,
        cond1: {
          matched: nonZero,
          condText: `${b} <> 0`,
          actionDesc: `ΓΡΑΨΕ ${a} / ${b}: Εμφανίζεται το πηλίκο ${q}.`,
          varsAfter: { α: a, β: b },
          branchOutput: String(q),
        },
        cond2: {
          matched: !nonZero,
          condText: `${b} = 0`,
          actionDesc: "ΓΡΑΨΕ 'Αδύνατη διαίρεση'.",
          varsAfter: { α: a, β: b },
          branchOutput: 'Αδύνατη διαίρεση',
        },
        finalOutput: 'Τέλος',
        finalOutDesc: "ΓΡΑΨΕ 'Τέλος'.",
      };
    }),

  'div-by-zero::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const a = values.α ?? 20;
      const b = values.β ?? 4;
      const isZero = b === 0;
      const q = isZero ? 0 : round2(a / b);
      return {
        initialVars: { α: '?', β: '?' },
        afterInputVars: { α: a, β: b },
        inputDesc: `ΔΙΑΒΑΣΕ α, β: α = ${a}, β = ${b}.`,
        switchExprDesc: `β = ${b}`,
        branches: [
          {
            caseLabel: '0',
            matched: isZero,
            actionDesc: "ΓΡΑΨΕ 'Αδύνατη διαίρεση'.",
            varsAfter: { α: a, β: b },
            branchOutput: 'Αδύνατη διαίρεση',
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: !isZero,
            actionDesc: `ΓΡΑΨΕ ${a} / ${b}: Εμφανίζεται το πηλίκο ${q}.`,
            varsAfter: { α: a, β: b },
            branchOutput: String(q),
          },
        ],
        finalOutput: 'Τέλος',
        finalOutDesc: "ΓΡΑΨΕ 'Τέλος'.",
      };
    }),

  'range-10-20::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const x = values.x ?? 15;
      const inRange = x >= 10 && x <= 20;
      return {
        initialVars: { x: '?' },
        afterInputVars: { x },
        inputDesc: `ΔΙΑΒΑΣΕ x: x = ${x}.`,
        switchExprDesc: `x = ${x}`,
        branches: [
          {
            caseLabel: '10..20',
            matched: inRange,
            actionDesc: "ΓΡΑΨΕ 'Εντός ορίων'.",
            varsAfter: { x },
            branchOutput: 'Εντός ορίων',
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: !inRange,
            actionDesc: "ΓΡΑΨΕ 'Εκτός ορίων'.",
            varsAfter: { x },
            branchOutput: 'Εκτός ορίων',
          },
        ],
        finalOutput: String(x),
        finalOutDesc: `ΓΡΑΨΕ x: Εμφανίζεται η τιμή ${x}.`,
      };
    }),

  'range-10-20::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIfSteps(conv.lines, (values) => {
      const x = values.x ?? 15;
      return {
        initialVars: { x: '?' },
        afterInputVars: { x },
        inputDesc: `ΔΙΑΒΑΣΕ x: x = ${x}.`,
        cond1Text: `${x} < 10`,
        cond1True: x < 10,
        b1Desc: "ΓΡΑΨΕ 'Εκτός ορίων'.",
        b1Vars: { x },
        b1Output: 'Εκτός ορίων',
        cond2Text: `${x} <= 20`,
        cond2True: x <= 20,
        b2Desc: "ΓΡΑΨΕ 'Εντός ορίων'.",
        b2Vars: { x },
        b2Output: 'Εντός ορίων',
        b3Desc: "ΓΡΑΨΕ 'Εκτός ορίων'.",
        b3Vars: { x },
        b3Output: 'Εκτός ορίων',
        finalOutput: () => String(x),
        finalOutDesc: () => `ΓΡΑΨΕ x: Εμφανίζεται η τιμή ${x}.`,
      };
    }),

  'overtime-pay::2 Απλά ΑΝ': (conv) =>
    buildDoubleSimpleIfSteps(conv.lines, (values) => {
      const h = Math.trunc(values.ώρες ?? 35);
      const normal = h <= 40;
      const pay = normal ? h * 10 : 400 + (h - 40) * 15;
      return {
        initialVars: { ώρες: '?', μ: '?' },
        afterInputVars: { ώρες: h, μ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ώρες: ώρες = ${h}.`,
        cond1: {
          matched: normal,
          condText: `${h} <= 40`,
          actionDesc: `μ ← ${h} * 10 = ${pay}.`,
          varsAfter: { ώρες: h, μ: pay },
        },
        cond2: {
          matched: !normal,
          condText: `${h} > 40`,
          actionDesc: `μ ← 400 + (${h} - 40) * 15 = ${pay}.`,
          varsAfter: { ώρες: h, μ: pay },
        },
        finalOutput: String(pay),
        finalOutDesc: `ΓΡΑΨΕ μ: Εμφανίζεται ο μισθός ${pay}.`,
      };
    }),

  'overtime-pay::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const h = Math.trunc(values.ώρες ?? 35);
      const normal = h <= 40;
      const pay = normal ? h * 10 : 400 + (h - 40) * 15;
      return {
        initialVars: { ώρες: '?', μ: '?' },
        afterInputVars: { ώρες: h, μ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ώρες: ώρες = ${h}.`,
        switchExprDesc: `ώρες = ${h}`,
        branches: [
          {
            caseLabel: '<= 40',
            matched: normal,
            actionDesc: `μ ← ${h} * 10 = ${pay}.`,
            varsAfter: { ώρες: h, μ: pay },
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: !normal,
            actionDesc: `μ ← 400 + (${h} - 40) * 15 = ${pay}.`,
            varsAfter: { ώρες: h, μ: pay },
          },
        ],
        finalOutput: String(pay),
        finalOutDesc: `ΓΡΑΨΕ μ: Εμφανίζεται ο μισθός ${pay}.`,
      };
    }),

  'ticket-discount-or::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIfSteps(conv.lines, (values) => {
      const age = Math.trunc(values.ηλ ?? 14);
      return {
        initialVars: { ηλ: '?', τιμή: '?' },
        afterInputVars: { ηλ: age, τιμή: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ηλ: ηλ = ${age}.`,
        cond1Text: `${age} < 18`,
        cond1True: age < 18,
        b1Desc: 'τιμή ← 6 (μειωμένο εισιτήριο).',
        b1Vars: { ηλ: age, τιμή: 6 },
        cond2Text: `${age} >= 65`,
        cond2True: age >= 65,
        b2Desc: 'τιμή ← 6 (μειωμένο εισιτήριο).',
        b2Vars: { ηλ: age, τιμή: 6 },
        b3Desc: 'τιμή ← 12 (κανονικό εισιτήριο).',
        b3Vars: { ηλ: age, τιμή: 12 },
        finalOutput: (b) => (b === 3 ? '12' : '6'),
        finalOutDesc: (b) => `ΓΡΑΨΕ τιμή: Εμφανίζεται η τιμή ${b === 3 ? 12 : 6}.`,
      };
    }),

  'ticket-discount-or::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const age = Math.trunc(values.ηλ ?? 14);
      const price = age < 18 || age >= 65 ? 6 : 12;
      return {
        initialVars: { ηλ: '?', τιμή: '?' },
        afterInputVars: { ηλ: age, τιμή: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ηλ: ηλ = ${age}.`,
        switchExprDesc: `ηλ = ${age}`,
        branches: [
          {
            caseLabel: '< 18',
            matched: age < 18,
            actionDesc: 'τιμή ← 6 (μειωμένο εισιτήριο).',
            varsAfter: { ηλ: age, τιμή: 6 },
          },
          {
            caseLabel: '>= 65',
            matched: age >= 65,
            actionDesc: 'τιμή ← 6 (μειωμένο εισιτήριο).',
            varsAfter: { ηλ: age, τιμή: 6 },
          },
          {
            caseLabel: 'ΑΛΛΙΩΣ',
            matched: age >= 18 && age < 65,
            actionDesc: 'τιμή ← 12 (κανονικό εισιτήριο).',
            varsAfter: { ηλ: age, τιμή: 12 },
          },
        ],
        finalOutput: String(price),
        finalOutDesc: `ΓΡΑΨΕ τιμή: Εμφανίζεται η τιμή ${price}.`,
      };
    }),

  // ---------------- MULTI-IF (9 examples x 2) ----------------
  'grade-label::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const g = values.βαθμός ?? 19;
      const cat = g >= 18.5 ? 'Άριστα' : g >= 10 ? 'Προάγεται' : 'Μένει';
      return {
        initialVars: { βαθμός: '?', κατ: '?' },
        afterInputVars: { βαθμός: g, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ βαθμός: βαθμός = ${g}.`,
        switchExprDesc: `βαθμός = ${g}`,
        branches: [
          { caseLabel: '>= 18.5', matched: g >= 18.5, actionDesc: "κατ ← 'Άριστα'.", varsAfter: { βαθμός: g, κατ: 'Άριστα' } },
          { caseLabel: '>= 10', matched: g < 18.5 && g >= 10, actionDesc: "κατ ← 'Προάγεται'.", varsAfter: { βαθμός: g, κατ: 'Προάγεται' } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: g < 10, actionDesc: "κατ ← 'Μένει'.", varsAfter: { βαθμός: g, κατ: 'Μένει' } },
        ],
        finalOutput: cat,
        finalOutDesc: `ΓΡΑΨΕ κατ: Εμφανίζεται '${cat}'.`,
      };
    }),

  'grade-label::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const g = values.βαθμός ?? 19;
      const outs = ['', 'Άριστα', 'Προάγεται', 'Μένει'] as const;
      return {
        initialVars: { βαθμός: '?', κατ: '?' },
        afterInputVars: { βαθμός: g, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ βαθμός: βαθμός = ${g}.`,
        cond1Text: `${g} >= 18.5`,
        cond1True: g >= 18.5,
        b1Desc: "κατ ← 'Άριστα'.",
        b1Vars: { βαθμός: g, κατ: 'Άριστα' },
        cond2Text: `${g} >= 10`,
        cond2True: g >= 10,
        b2Desc: "κατ ← 'Προάγεται'.",
        b2Vars: { βαθμός: g, κατ: 'Προάγεται' },
        b3Desc: "κατ ← 'Μένει'.",
        b3Vars: { βαθμός: g, κατ: 'Μένει' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ κατ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'full-sign::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const x = values.x ?? 8;
      return {
        initialVars: { x: '?' },
        afterInputVars: { x },
        inputDesc: `ΔΙΑΒΑΣΕ x: x = ${x}.`,
        switchExprDesc: `x = ${x}`,
        branches: [
          { caseLabel: '> 0', matched: x > 0, actionDesc: "ΓΡΑΨΕ 'Θετικός'.", varsAfter: { x }, branchOutput: 'Θετικός' },
          { caseLabel: '0', matched: x === 0, actionDesc: "ΓΡΑΨΕ 'Μηδέν'.", varsAfter: { x }, branchOutput: 'Μηδέν' },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: x < 0, actionDesc: "ΓΡΑΨΕ 'Αρνητικός'.", varsAfter: { x }, branchOutput: 'Αρνητικός' },
        ],
        finalOutput: 'Τέλος',
        finalOutDesc: "ΓΡΑΨΕ 'Τέλος'.",
      };
    }),

  'full-sign::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const x = values.x ?? 8;
      return {
        initialVars: { x: '?' },
        afterInputVars: { x },
        inputDesc: `ΔΙΑΒΑΣΕ x: x = ${x}.`,
        cond1Text: `${x} > 0`,
        cond1True: x > 0,
        b1Desc: "ΓΡΑΨΕ 'Θετικός'.",
        b1Vars: { x },
        b1Output: 'Θετικός',
        cond2Text: `${x} = 0`,
        cond2True: x === 0,
        b2Desc: "ΓΡΑΨΕ 'Μηδέν'.",
        b2Vars: { x },
        b2Output: 'Μηδέν',
        b3Desc: "ΓΡΑΨΕ 'Αρνητικός'.",
        b3Vars: { x },
        b3Output: 'Αρνητικός',
        finalOutput: () => 'Τέλος',
        finalOutDesc: () => "ΓΡΑΨΕ 'Τέλος'.",
      };
    }),

  'shipping-fee::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const w = values.βάρος ?? 3;
      const c = w <= 5 ? 4 : w <= 15 ? 8 : round2(w * 1.2);
      return {
        initialVars: { βάρος: '?', κόστος: '?' },
        afterInputVars: { βάρος: w, κόστος: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ βάρος: βάρος = ${w}.`,
        switchExprDesc: `βάρος = ${w}`,
        branches: [
          { caseLabel: '<= 5', matched: w <= 5, actionDesc: 'κόστος ← 4.', varsAfter: { βάρος: w, κόστος: 4 } },
          { caseLabel: '<= 15', matched: w > 5 && w <= 15, actionDesc: 'κόστος ← 8.', varsAfter: { βάρος: w, κόστος: 8 } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: w > 15, actionDesc: `κόστος ← ${w} * 1.2 = ${c}.`, varsAfter: { βάρος: w, κόστος: c } },
        ],
        finalOutput: String(c),
        finalOutDesc: `ΓΡΑΨΕ κόστος: Εμφανίζεται ${c}.`,
      };
    }),

  'shipping-fee::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const w = values.βάρος ?? 3;
      const c3 = round2(w * 1.2);
      const vals = [0, 4, 8, c3] as const;
      return {
        initialVars: { βάρος: '?', κόστος: '?' },
        afterInputVars: { βάρος: w, κόστος: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ βάρος: βάρος = ${w}.`,
        cond1Text: `${w} <= 5`,
        cond1True: w <= 5,
        b1Desc: 'κόστος ← 4.',
        b1Vars: { βάρος: w, κόστος: 4 },
        cond2Text: `${w} <= 15`,
        cond2True: w <= 15,
        b2Desc: 'κόστος ← 8.',
        b2Vars: { βάρος: w, κόστος: 8 },
        b3Desc: `κόστος ← ${w} * 1.2 = ${c3}.`,
        b3Vars: { βάρος: w, κόστος: c3 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ κόστος: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  'scaled-billing::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const k = Math.trunc(values.κ ?? 80);
      const p1 = round2(k * 0.1);
      const p2 = round2(k * 0.2);
      const p3 = round2(k * 0.3);
      const p = k <= 100 ? p1 : k <= 200 ? p2 : p3;
      return {
        initialVars: { κ: '?', ποσό: '?' },
        afterInputVars: { κ: k, ποσό: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κ: κ = ${k}.`,
        switchExprDesc: `κ = ${k}`,
        branches: [
          { caseLabel: '<= 100', matched: k <= 100, actionDesc: `ποσό ← ${k} * 0.1 = ${p1}.`, varsAfter: { κ: k, ποσό: p1 } },
          { caseLabel: '<= 200', matched: k > 100 && k <= 200, actionDesc: `ποσό ← ${k} * 0.2 = ${p2}.`, varsAfter: { κ: k, ποσό: p2 } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: k > 200, actionDesc: `ποσό ← ${k} * 0.3 = ${p3}.`, varsAfter: { κ: k, ποσό: p3 } },
        ],
        finalOutput: String(p),
        finalOutDesc: `ΓΡΑΨΕ ποσό: Εμφανίζεται ${p}.`,
      };
    }),

  'scaled-billing::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const k = Math.trunc(values.κ ?? 80);
      const p1 = round2(k * 0.1);
      const p2 = round2(k * 0.2);
      const p3 = round2(k * 0.3);
      const vals = [0, p1, p2, p3] as const;
      return {
        initialVars: { κ: '?', ποσό: '?' },
        afterInputVars: { κ: k, ποσό: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κ: κ = ${k}.`,
        cond1Text: `${k} <= 100`,
        cond1True: k <= 100,
        b1Desc: `ποσό ← ${k} * 0.1 = ${p1}.`,
        b1Vars: { κ: k, ποσό: p1 },
        cond2Text: `${k} <= 200`,
        cond2True: k <= 200,
        b2Desc: `ποσό ← ${k} * 0.2 = ${p2}.`,
        b2Vars: { κ: k, ποσό: p2 },
        b3Desc: `ποσό ← ${k} * 0.3 = ${p3}.`,
        b3Vars: { κ: k, ποσό: p3 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ ποσό: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  'tiered-billing::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const k = Math.trunc(values.κ ?? 80);
      const p1 = round2(k * 0.1);
      const p2 = round2(100 * 0.1 + (k - 100) * 0.2);
      const p3 = round2(100 * 0.1 + 100 * 0.2 + (k - 200) * 0.3);
      const p = k <= 100 ? p1 : k <= 200 ? p2 : p3;
      return {
        initialVars: { κ: '?', ποσό: '?' },
        afterInputVars: { κ: k, ποσό: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κ: κ = ${k}.`,
        switchExprDesc: `κ = ${k}`,
        branches: [
          { caseLabel: '<= 100', matched: k <= 100, actionDesc: `ποσό ← ${k} * 0.1 = ${p1}.`, varsAfter: { κ: k, ποσό: p1 } },
          { caseLabel: '<= 200', matched: k > 100 && k <= 200, actionDesc: `ποσό ← 10 + (${k} - 100) * 0.2 = ${p2}.`, varsAfter: { κ: k, ποσό: p2 } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: k > 200, actionDesc: `ποσό ← 30 + (${k} - 200) * 0.3 = ${p3}.`, varsAfter: { κ: k, ποσό: p3 } },
        ],
        finalOutput: String(p),
        finalOutDesc: `ΓΡΑΨΕ ποσό: Εμφανίζεται ${p}.`,
      };
    }),

  'tiered-billing::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const k = Math.trunc(values.κ ?? 80);
      const p1 = round2(k * 0.1);
      const p2 = round2(100 * 0.1 + (k - 100) * 0.2);
      const p3 = round2(100 * 0.1 + 100 * 0.2 + (k - 200) * 0.3);
      const vals = [0, p1, p2, p3] as const;
      return {
        initialVars: { κ: '?', ποσό: '?' },
        afterInputVars: { κ: k, ποσό: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κ: κ = ${k}.`,
        cond1Text: `${k} <= 100`,
        cond1True: k <= 100,
        b1Desc: `ποσό ← ${k} * 0.1 = ${p1}.`,
        b1Vars: { κ: k, ποσό: p1 },
        cond2Text: `${k} <= 200`,
        cond2True: k <= 200,
        b2Desc: `ποσό ← 10 + (${k} - 100) * 0.2 = ${p2}.`,
        b2Vars: { κ: k, ποσό: p2 },
        b3Desc: `ποσό ← 30 + (${k} - 200) * 0.3 = ${p3}.`,
        b3Vars: { κ: k, ποσό: p3 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ ποσό: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  'bmi-index::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const bmi = values.δμσ ?? 17.5;
      const cat = bmi < 18.5 ? 'Ελλιποβαρής' : bmi < 25 ? 'Φυσιολογικός' : 'Υπέρβαρος';
      return {
        initialVars: { δμσ: '?', κατ: '?' },
        afterInputVars: { δμσ: bmi, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ δμσ: δμσ = ${bmi}.`,
        switchExprDesc: `δμσ = ${bmi}`,
        branches: [
          { caseLabel: '< 18.5', matched: bmi < 18.5, actionDesc: "κατ ← 'Ελλιποβαρής'.", varsAfter: { δμσ: bmi, κατ: 'Ελλιποβαρής' } },
          { caseLabel: '< 25', matched: bmi >= 18.5 && bmi < 25, actionDesc: "κατ ← 'Φυσιολογικός'.", varsAfter: { δμσ: bmi, κατ: 'Φυσιολογικός' } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: bmi >= 25, actionDesc: "κατ ← 'Υπέρβαρος'.", varsAfter: { δμσ: bmi, κατ: 'Υπέρβαρος' } },
        ],
        finalOutput: cat,
        finalOutDesc: `ΓΡΑΨΕ κατ: Εμφανίζεται '${cat}'.`,
      };
    }),

  'bmi-index::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const bmi = values.δμσ ?? 17.5;
      const outs = ['', 'Ελλιποβαρής', 'Φυσιολογικός', 'Υπέρβαρος'] as const;
      return {
        initialVars: { δμσ: '?', κατ: '?' },
        afterInputVars: { δμσ: bmi, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ δμσ: δμσ = ${bmi}.`,
        cond1Text: `${bmi} < 18.5`,
        cond1True: bmi < 18.5,
        b1Desc: "κατ ← 'Ελλιποβαρής'.",
        b1Vars: { δμσ: bmi, κατ: 'Ελλιποβαρής' },
        cond2Text: `${bmi} < 25`,
        cond2True: bmi < 25,
        b2Desc: "κατ ← 'Φυσιολογικός'.",
        b2Vars: { δμσ: bmi, κατ: 'Φυσιολογικός' },
        b3Desc: "κατ ← 'Υπέρβαρος'.",
        b3Vars: { δμσ: bmi, κατ: 'Υπέρβαρος' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ κατ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'angle-type::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const g = values.γ ?? 45;
      const kind = g < 90 ? 'Οξεία' : g === 90 ? 'Ορθή' : 'Αμβλεία';
      return {
        initialVars: { γ: '?', είδος: '?' },
        afterInputVars: { γ: g, είδος: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ γ: γ = ${g}.`,
        switchExprDesc: `γ = ${g}`,
        branches: [
          { caseLabel: '< 90', matched: g < 90, actionDesc: "είδος ← 'Οξεία'.", varsAfter: { γ: g, είδος: 'Οξεία' } },
          { caseLabel: '90', matched: g === 90, actionDesc: "είδος ← 'Ορθή'.", varsAfter: { γ: g, είδος: 'Ορθή' } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: g > 90, actionDesc: "είδος ← 'Αμβλεία'.", varsAfter: { γ: g, είδος: 'Αμβλεία' } },
        ],
        finalOutput: kind,
        finalOutDesc: `ΓΡΑΨΕ είδος: Εμφανίζεται '${kind}'.`,
      };
    }),

  'angle-type::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const g = values.γ ?? 45;
      const outs = ['', 'Οξεία', 'Ορθή', 'Αμβλεία'] as const;
      return {
        initialVars: { γ: '?', είδος: '?' },
        afterInputVars: { γ: g, είδος: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ γ: γ = ${g}.`,
        cond1Text: `${g} < 90`,
        cond1True: g < 90,
        b1Desc: "είδος ← 'Οξεία'.",
        b1Vars: { γ: g, είδος: 'Οξεία' },
        cond2Text: `${g} = 90`,
        cond2True: g === 90,
        b2Desc: "είδος ← 'Ορθή'.",
        b2Vars: { γ: g, είδος: 'Ορθή' },
        b3Desc: "είδος ← 'Αμβλεία'.",
        b3Vars: { γ: g, είδος: 'Αμβλεία' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ είδος: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'income-tax::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const inc = values.εισ ?? 8000;
      const t2 = round2((inc - 10000) * 0.1);
      const t3 = round2(1000 + (inc - 20000) * 0.2);
      const tax = inc <= 10000 ? 0 : inc <= 20000 ? t2 : t3;
      return {
        initialVars: { εισ: '?', φ: '?' },
        afterInputVars: { εισ: inc, φ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ εισ: εισ = ${inc}.`,
        switchExprDesc: `εισ = ${inc}`,
        branches: [
          { caseLabel: '<= 10000', matched: inc <= 10000, actionDesc: 'φ ← 0 (αφορολόγητο).', varsAfter: { εισ: inc, φ: 0 } },
          { caseLabel: '<= 20000', matched: inc > 10000 && inc <= 20000, actionDesc: `φ ← (${inc} - 10000) * 0.1 = ${t2}.`, varsAfter: { εισ: inc, φ: t2 } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: inc > 20000, actionDesc: `φ ← 1000 + (${inc} - 20000) * 0.2 = ${t3}.`, varsAfter: { εισ: inc, φ: t3 } },
        ],
        finalOutput: String(tax),
        finalOutDesc: `ΓΡΑΨΕ φ: Εμφανίζεται ο φόρος ${tax}.`,
      };
    }),

  'income-tax::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const inc = values.εισ ?? 8000;
      const t2 = round2((inc - 10000) * 0.1);
      const t3 = round2(1000 + (inc - 20000) * 0.2);
      const vals = [0, 0, t2, t3] as const;
      return {
        initialVars: { εισ: '?', φ: '?' },
        afterInputVars: { εισ: inc, φ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ εισ: εισ = ${inc}.`,
        cond1Text: `${inc} <= 10000`,
        cond1True: inc <= 10000,
        b1Desc: 'φ ← 0.',
        b1Vars: { εισ: inc, φ: 0 },
        cond2Text: `${inc} <= 20000`,
        cond2True: inc <= 20000,
        b2Desc: `φ ← (${inc} - 10000) * 0.1 = ${t2}.`,
        b2Vars: { εισ: inc, φ: t2 },
        b3Desc: `φ ← 1000 + (${inc} - 20000) * 0.2 = ${t3}.`,
        b3Vars: { εισ: inc, φ: t3 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ φ: Εμφανίζεται ο φόρος ${vals[b]}.`,
      };
    }),

  'car-road-tax::ΕΠΙΛΕΞΕ': (conv) =>
    buildSwitchFanoutSteps(conv.lines, (values) => {
      const cc = Math.trunc(values.κυβ ?? 1200);
      const t2 = round2(280 + (cc - 1400) * 0.2);
      const t3 = round2(660 + (cc - 2000) * 0.45);
      const fee = cc <= 1400 ? 135 : cc <= 2000 ? t2 : t3;
      return {
        initialVars: { κυβ: '?', τέλη: '?' },
        afterInputVars: { κυβ: cc, τέλη: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κυβ: κυβ = ${cc}.`,
        switchExprDesc: `κυβ = ${cc}`,
        branches: [
          { caseLabel: '<= 1400', matched: cc <= 1400, actionDesc: 'τέλη ← 135.', varsAfter: { κυβ: cc, τέλη: 135 } },
          { caseLabel: '<= 2000', matched: cc > 1400 && cc <= 2000, actionDesc: `τέλη ← 280 + (${cc} - 1400) * 0.20 = ${t2}.`, varsAfter: { κυβ: cc, τέλη: t2 } },
          { caseLabel: 'ΑΛΛΙΩΣ', matched: cc > 2000, actionDesc: `τέλη ← 660 + (${cc} - 2000) * 0.45 = ${t3}.`, varsAfter: { κυβ: cc, τέλη: t3 } },
        ],
        finalOutput: String(fee),
        finalOutDesc: `ΓΡΑΨΕ τέλη: Εμφανίζεται ${fee}.`,
      };
    }),

  'car-road-tax::Εμφωλευμένη ΑΝ': (conv) =>
    buildNestedIfSteps(conv.lines, (values) => {
      const cc = Math.trunc(values.κυβ ?? 1200);
      const t2 = round2(280 + (cc - 1400) * 0.2);
      const t3 = round2(660 + (cc - 2000) * 0.45);
      const vals = [0, 135, t2, t3] as const;
      return {
        initialVars: { κυβ: '?', τέλη: '?' },
        afterInputVars: { κυβ: cc, τέλη: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κυβ: κυβ = ${cc}.`,
        cond1Text: `${cc} <= 1400`,
        cond1True: cc <= 1400,
        b1Desc: 'τέλη ← 135.',
        b1Vars: { κυβ: cc, τέλη: 135 },
        cond2Text: `${cc} <= 2000`,
        cond2True: cc <= 2000,
        b2Desc: `τέλη ← 280 + (${cc} - 1400) * 0.20 = ${t2}.`,
        b2Vars: { κυβ: cc, τέλη: t2 },
        b3Desc: `τέλη ← 660 + (${cc} - 2000) * 0.45 = ${t3}.`,
        b3Vars: { κυβ: cc, τέλη: t3 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ τέλη: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  // ---------------- SELECT-CASE (8 examples -> Πολλαπλή ΑΝ) ----------------
  'day-of-week::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const d = Math.trunc(values.ημ ?? 1);
      const outs = ['', 'Δευτέρα', 'Εργάσιμη', 'Σαββατοκύριακο', 'Μη έγκυρη'] as const;
      return {
        initialVars: { ημ: '?', κατ: '?' },
        afterInputVars: { ημ: d, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ημ: ημ = ${d}.`,
        cond1Text: `${d} = 1`,
        cond1True: d === 1,
        c1Desc: "κατ ← 'Δευτέρα'.",
        c1Vars: { ημ: d, κατ: 'Δευτέρα' },
        cond2Text: `(${d} >= 2) ΚΑΙ (${d} <= 5)`,
        cond2True: d >= 2 && d <= 5,
        c2Desc: "κατ ← 'Εργάσιμη'.",
        c2Vars: { ημ: d, κατ: 'Εργάσιμη' },
        cond3Text: `(${d} = 6) Ή (${d} = 7)`,
        cond3True: d === 6 || d === 7,
        c3Desc: "κατ ← 'Σαββατοκύριακο'.",
        c3Vars: { ημ: d, κατ: 'Σαββατοκύριακο' },
        c4Desc: "κατ ← 'Μη έγκυρη'.",
        c4Vars: { ημ: d, κατ: 'Μη έγκυρη' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ κατ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'month-season::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const m = Math.trunc(values.μ ?? 4);
      const outs = ['', 'Άνοιξη', 'Καλοκαίρι', 'Φθινόπωρο', 'Χειμώνας'] as const;
      return {
        initialVars: { μ: '?', επ: '?' },
        afterInputVars: { μ: m, επ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ μ: μ = ${m}.`,
        cond1Text: `(${m} >= 3) ΚΑΙ (${m} <= 5)`,
        cond1True: m >= 3 && m <= 5,
        c1Desc: "επ ← 'Άνοιξη'.",
        c1Vars: { μ: m, επ: 'Άνοιξη' },
        cond2Text: `(${m} >= 6) ΚΑΙ (${m} <= 8)`,
        cond2True: m >= 6 && m <= 8,
        c2Desc: "επ ← 'Καλοκαίρι'.",
        c2Vars: { μ: m, επ: 'Καλοκαίρι' },
        cond3Text: `(${m} >= 9) ΚΑΙ (${m} <= 11)`,
        cond3True: m >= 9 && m <= 11,
        c3Desc: "επ ← 'Φθινόπωρο'.",
        c3Vars: { μ: m, επ: 'Φθινόπωρο' },
        c4Desc: "επ ← 'Χειμώνας'.",
        c4Vars: { μ: m, επ: 'Χειμώνας' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ επ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'grade-select::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const g = values.β ?? 19;
      const outs = ['', 'Άριστα', 'Πολύ Καλά', 'Καλά', 'Αποτυχία'] as const;
      return {
        initialVars: { β: '?', κατ: '?' },
        afterInputVars: { β: g, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ β: β = ${g}.`,
        cond1Text: `${g} >= 18.5`,
        cond1True: g >= 18.5,
        c1Desc: "κατ ← 'Άριστα'.",
        c1Vars: { β: g, κατ: 'Άριστα' },
        cond2Text: `${g} >= 15`,
        cond2True: g >= 15,
        c2Desc: "κατ ← 'Πολύ Καλά'.",
        c2Vars: { β: g, κατ: 'Πολύ Καλά' },
        cond3Text: `${g} >= 10`,
        cond3True: g >= 10,
        c3Desc: "κατ ← 'Καλά'.",
        c3Vars: { β: g, κατ: 'Καλά' },
        c4Desc: "κατ ← 'Αποτυχία'.",
        c4Vars: { β: g, κατ: 'Αποτυχία' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ κατ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'traffic-light::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const k = Math.trunc(values.κ ?? 1);
      const outs = ['', 'Στάση', 'Προσοχή', 'Πορεία', 'Εκτός λειτουργίας'] as const;
      return {
        initialVars: { κ: '?', μνμ: '?' },
        afterInputVars: { κ: k, μνμ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ κ: κ = ${k}.`,
        cond1Text: `${k} = 1`,
        cond1True: k === 1,
        c1Desc: "μνμ ← 'Στάση'.",
        c1Vars: { κ: k, μνμ: 'Στάση' },
        cond2Text: `${k} = 2`,
        cond2True: k === 2,
        c2Desc: "μνμ ← 'Προσοχή'.",
        c2Vars: { κ: k, μνμ: 'Προσοχή' },
        cond3Text: `${k} = 3`,
        cond3True: k === 3,
        c3Desc: "μνμ ← 'Πορεία'.",
        c3Vars: { κ: k, μνμ: 'Πορεία' },
        c4Desc: "μνμ ← 'Εκτός λειτουργίας'.",
        c4Vars: { κ: k, μνμ: 'Εκτός λειτουργίας' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ μνμ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'atm-menu::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const ch = Math.trunc(values.επ ?? 1);
      const outs = ['', 'Υπόλοιπο', 'Ανάληψη', 'Κατάθεση', 'Άκυρη επιλογή'] as const;
      return {
        initialVars: { επ: '?', εν: '?' },
        afterInputVars: { επ: ch, εν: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ επ: επ = ${ch}.`,
        cond1Text: `${ch} = 1`,
        cond1True: ch === 1,
        c1Desc: "εν ← 'Υπόλοιπο'.",
        c1Vars: { επ: ch, εν: 'Υπόλοιπο' },
        cond2Text: `${ch} = 2`,
        cond2True: ch === 2,
        c2Desc: "εν ← 'Ανάληψη'.",
        c2Vars: { επ: ch, εν: 'Ανάληψη' },
        cond3Text: `${ch} = 3`,
        cond3True: ch === 3,
        c3Desc: "εν ← 'Κατάθεση'.",
        c3Vars: { επ: ch, εν: 'Κατάθεση' },
        c4Desc: "εν ← 'Άκυρη επιλογή'.",
        c4Vars: { επ: ch, εν: 'Άκυρη επιλογή' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ εν: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'parcel-zone::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const km = Math.trunc(values.χλμ ?? 12);
      const vals = [0, 3, 7, 12, 0] as const;
      return {
        initialVars: { χλμ: '?', κόστος: '?' },
        afterInputVars: { χλμ: km, κόστος: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ χλμ: χλμ = ${km}.`,
        cond1Text: `(${km} >= 1) ΚΑΙ (${km} <= 20)`,
        cond1True: km >= 1 && km <= 20,
        c1Desc: 'κόστος ← 3.',
        c1Vars: { χλμ: km, κόστος: 3 },
        cond2Text: `(${km} >= 21) ΚΑΙ (${km} <= 100)`,
        cond2True: km >= 21 && km <= 100,
        c2Desc: 'κόστος ← 7.',
        c2Vars: { χλμ: km, κόστος: 7 },
        cond3Text: `${km} > 100`,
        cond3True: km > 100,
        c3Desc: 'κόστος ← 12.',
        c3Vars: { χλμ: km, κόστος: 12 },
        c4Desc: 'κόστος ← 0.',
        c4Vars: { χλμ: km, κόστος: 0 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ κόστος: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  'age-group::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const age = Math.trunc(values.ηλ ?? 9);
      const outs = ['', 'Παιδί', 'Έφηβος', 'Ενήλικας', 'Συνταξιούχος'] as const;
      return {
        initialVars: { ηλ: '?', κατ: '?' },
        afterInputVars: { ηλ: age, κατ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ ηλ: ηλ = ${age}.`,
        cond1Text: `${age} < 12`,
        cond1True: age < 12,
        c1Desc: "κατ ← 'Παιδί'.",
        c1Vars: { ηλ: age, κατ: 'Παιδί' },
        cond2Text: `(${age} >= 12) ΚΑΙ (${age} <= 17)`,
        cond2True: age >= 12 && age <= 17,
        c2Desc: "κατ ← 'Έφηβος'.",
        c2Vars: { ηλ: age, κατ: 'Έφηβος' },
        cond3Text: `(${age} >= 18) ΚΑΙ (${age} <= 64)`,
        cond3True: age >= 18 && age <= 64,
        c3Desc: "κατ ← 'Ενήλικας'.",
        c3Vars: { ηλ: age, κατ: 'Ενήλικας' },
        c4Desc: "κατ ← 'Συνταξιούχος'.",
        c4Vars: { ηλ: age, κατ: 'Συνταξιούχος' },
        finalOutput: (b) => outs[b],
        finalOutDesc: (b) => `ΓΡΑΨΕ κατ: Εμφανίζεται '${outs[b]}'.`,
      };
    }),

  'podium-prize::Πολλαπλή ΑΝ': (conv) =>
    buildMultiIf3Steps(conv.lines, (values) => {
      const pos = Math.trunc(values.θ ?? 1);
      const vals = [0, 500, 300, 150, 0] as const;
      return {
        initialVars: { θ: '?', έπ: '?' },
        afterInputVars: { θ: pos, έπ: '?' },
        inputDesc: `ΔΙΑΒΑΣΕ θ: θ = ${pos}.`,
        cond1Text: `${pos} = 1`,
        cond1True: pos === 1,
        c1Desc: 'έπ ← 500.',
        c1Vars: { θ: pos, έπ: 500 },
        cond2Text: `${pos} = 2`,
        cond2True: pos === 2,
        c2Desc: 'έπ ← 300.',
        c2Vars: { θ: pos, έπ: 300 },
        cond3Text: `${pos} = 3`,
        cond3True: pos === 3,
        c3Desc: 'έπ ← 150.',
        c3Vars: { θ: pos, έπ: 150 },
        c4Desc: 'έπ ← 0.',
        c4Vars: { θ: pos, έπ: 0 },
        finalOutput: (b) => String(vals[b]),
        finalOutDesc: (b) => `ΓΡΑΨΕ έπ: Εμφανίζεται ${vals[b]}.`,
      };
    }),

  // ---------------- LOOPS (12 conversions) ----------------
  'sum-1-to-n::ΓΙΑ': (conv) => buildSumForSteps(conv.lines, 3),
  'sum-1-to-n::ΜΕΧΡΙΣ_ΟΤΟΥ': (conv) => buildSumGuardedRepeatSteps(conv.lines, 3),
  'factorial-while::ΓΙΑ': (conv) => buildFactorialForSteps(conv.lines),
  'factorial-while::ΜΕΧΡΙΣ_ΟΤΟΥ': (conv) => buildFactorialGuardedRepeatSteps(conv.lines),
  'boat-capacity-while::ΜΕΧΡΙΣ_ΟΤΟΥ': (conv) => buildBoatGuardedRepeatSteps(conv.lines),
  'repeat-sum-1-to-n::ΟΣΟ': (conv) => buildSumWhileSteps(conv.lines, 3),
  'repeat-sum-1-to-n::ΓΙΑ': (conv) => buildSumForSteps(conv.lines, 3),
  'repeat-factorial::ΟΣΟ': (conv) => buildFactorialWhileSteps(conv.lines),
  'repeat-valid-range::ΟΣΟ': (conv) => buildValidRangeWhileSteps(conv.lines),
  'for-sum-1-to-n::ΟΣΟ': (conv) => buildSumWhileSteps(conv.lines, 4),
  'for-sum-1-to-n::ΜΕΧΡΙΣ_ΟΤΟΥ': (conv) => buildSumGuardedRepeatSteps(conv.lines, 4),
  'for-max-count::ΟΣΟ': (conv) => buildMaxCountWhileSteps(conv.lines),
};

export function attachConversionSteps(
  exampleId: string,
  conversions?: LoopConversion[]
): LoopConversion[] | undefined {
  if (!conversions || conversions.length === 0) return conversions;
  return conversions.map((conv) => {
    if (conv.buildSteps) return conv;
    const factory = CONVERSION_STEP_FACTORIES[`${exampleId}::${conv.targetLoop}`];
    return factory ? { ...conv, buildSteps: factory(conv) } : conv;
  });
}
