import type { ArrayCellStatus, ArrayPointer, ArrayVisItem, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH } from './arrayHelpers';

function isSlotOccupiedLinear(slot: number, front: number, rear: number): boolean {
  if (front === 0 || rear === 0) return false;
  return slot >= front && slot <= rear;
}

function makeQueueItems(
  slots: Array<number | string | null>,
  front: number,
  rear: number,
  opts?: {
    highlightSlot?: number;
    highlightStatus?: ArrayCellStatus;
    forceValueAtSlot?: number;
    forceVisibleSlots?: number[];
  }
): ArrayVisItem[] {
  return slots.map((val, idx) => {
    const slot = idx + 1;
    const occupied = isSlotOccupiedLinear(slot, front, rear);
    const forcedVisible = opts?.forceVisibleSlots?.includes(slot) ?? false;
    let status: ArrayCellStatus = occupied ? 'active' : forcedVisible ? 'sorted' : 'discarded';
    if (opts?.highlightSlot === slot && opts.highlightStatus) {
      status = opts.highlightStatus;
    } else if (occupied && slot === front) {
      status = 'compare';
    }
    const showVal = occupied || opts?.forceValueAtSlot === slot || forcedVisible;
    return {
      id: slot,
      value: showVal && val !== null ? val : '—',
      status,
    };
  });
}

function makeQueueStep(opts: {
  lineIndex: number;
  stateKind: SimStep['stateKind'];
  vars: Record<string, string | number>;
  outputs?: string[];
  explanation: string;
  arrayName?: string;
  slots: Array<number | string | null>;
  front: number;
  rear: number;
  highlightSlot?: number;
  highlightStatus?: ArrayCellStatus;
  forceValueAtSlot?: number;
  forceVisibleSlots?: number[];
  statusText: string;
  target?: number | string;
}): SimStep {
  const pointers: ArrayPointer[] = [];
  if (opts.front >= 1 && opts.front <= opts.slots.length) {
    pointers.push({ label: 'front', index: opts.front, tone: 'emerald' });
  }
  if (opts.rear >= 1 && opts.rear <= opts.slots.length) {
    pointers.push({ label: 'rear', index: opts.rear, tone: 'sky' });
  }
  return {
    lineIndex: opts.lineIndex,
    stateKind: opts.stateKind,
    activeNodeId: 'node-body',
    condLabel: '',
    path: ANIM_DUMMY_PATH,
    vars: opts.vars,
    outputs: opts.outputs ?? [],
    explanation: opts.explanation,
    arrayState: {
      arrayName: opts.arrayName ?? 'ΟΥ',
      mode: 'queue',
      target: opts.target,
      items: makeQueueItems(opts.slots, opts.front, opts.rear, {
        highlightSlot: opts.highlightSlot,
        highlightStatus: opts.highlightStatus,
        forceValueAtSlot: opts.forceValueAtSlot,
        forceVisibleSlots: opts.forceVisibleSlots,
      }),
      pointers,
      statusText: opts.statusText,
      stats: [
        { label: 'front', value: opts.front },
        { label: 'rear', value: opts.rear },
        { label: 'Χωρητ.', value: opts.slots.length },
      ],
    },
  };
}

const QUEUE_EXAMPLES: CodeExample[] = [
  {
    id: 'queue-enqueue-dequeue',
    title: 'Κλασικό Enqueue & Dequeue (FIFO)',
    summary:
      'Εισαγωγή στοιχείων στο πίσω άκρο (rear) και εξαγωγή από το μπροστινό άκρο (front): όποιος μπαίνει πρώτος εξυπηρετείται πρώτος!',
    inputsSpec: [{ name: 'χ', min: 10, max: 95, step: 5 }],
    presets: [
      { label: 'χ = 15', values: { χ: 15 } },
      { label: 'χ = 50', values: { χ: 50 } },
      { label: 'χ = 85', values: { χ: 85 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ουρά_FIFO',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], front, rear, χ, εξ',
      'ΑΡΧΗ',
      '  ΔΙΑΒΑΣΕ χ',
      '  front ← 0',
      '  rear ← 0',
      '  ! 3 εισαγωγές (Enqueue) στο rear',
      '  front ← 1',
      '  rear ← 1',
      '  ΟΥ[rear] ← χ',
      '  rear ← rear + 1',
      '  ΟΥ[rear] ← 30',
      '  rear ← rear + 1',
      '  ΟΥ[rear] ← 45',
      '  ! Εξαγωγή (Dequeue) από το front',
      '  ΑΝ front > 0 ΤΟΤΕ',
      '    εξ ← ΟΥ[front]',
      '    front ← front + 1',
      '  ΤΕΛΟΣ_ΑΝ',
      '  ΓΡΑΨΕ εξ, front, rear',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Αποτέλεσμα' },
    buildSteps(values) {
      const x = Math.trunc(values.χ ?? 15);
      const slots: Array<number | null> = Array(6).fill(null);
      let front = 0;
      let rear = 0;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front: '-', rear: '-', χ: '-' },
          explanation: 'Έναρξη προγράμματος Ουρά_FIFO.',
          slots: [...slots],
          front,
          rear,
          statusText: 'Έναρξη εκτέλεσης',
        }),
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { χ: x, front: '-', rear: '-' },
          explanation: `ΔΙΑΒΑΣΕ χ: Η τιμή του 1ου στοιχείου είναι χ = ${x}.`,
          slots: [...slots],
          front,
          rear,
          statusText: `Είσοδος: χ = ${x}`,
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'neutral',
          vars: { front: 0, rear: '-', χ: x },
          explanation: 'Αρχικοποίηση δείκτη αρχής: front ← 0.',
          slots: [...slots],
          front,
          rear,
          statusText: 'front ← 0',
        }),
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'neutral',
          vars: { front: 0, rear: 0, χ: x },
          explanation: 'Αρχικοποίηση δείκτη τέλους: rear ← 0. Η ουρά ΟΥ[6] είναι κενή.',
          slots: [...slots],
          front,
          rear,
          statusText: 'Άδεια ουρά (front = 0, rear = 0)',
        }),
      ];

      // Enqueue 1
      front = 1;
      steps.push(
        makeQueueStep({
          lineIndex: 8,
          stateKind: 'neutral',
          vars: { front, rear, χ: x },
          explanation: '1η εισαγωγή σε άδεια ουρά: θέτουμε front ← 1.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'compare',
          statusText: 'front ← 1 (πρώτο στοιχείο)',
        })
      );

      rear = 1;
      steps.push(
        makeQueueStep({
          lineIndex: 9,
          stateKind: 'neutral',
          vars: { front, rear, χ: x },
          explanation: '1η εισαγωγή: θέτουμε και rear ← 1.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'compare',
          statusText: 'rear ← 1',
        })
      );

      slots[0] = x;
      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[1]': x },
          explanation: `Τοποθέτηση 1ου στοιχείου: ΟΥ[1] ← ${x}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'found',
          statusText: `Enqueue(${x}) → front = 1, rear = 1`,
        })
      );

      // Enqueue 2
      rear = 2;
      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'neutral',
          vars: { front, rear },
          explanation: '2η εισαγωγή: προχωράμε το πίσω άκρο rear ← 2 (το front μένει στο 1).',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'compare',
          statusText: 'rear ← 2',
        })
      );

      slots[1] = 30;
      steps.push(
        makeQueueStep({
          lineIndex: 12,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[2]': 30 },
          explanation: 'Τοποθέτηση 2ου στοιχείου: ΟΥ[2] ← 30.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'found',
          statusText: 'Enqueue(30) → front = 1, rear = 2',
        })
      );

      // Enqueue 3
      rear = 3;
      steps.push(
        makeQueueStep({
          lineIndex: 13,
          stateKind: 'neutral',
          vars: { front, rear },
          explanation: '3η εισαγωγή: προχωράμε το πίσω άκρο rear ← 3.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 3,
          highlightStatus: 'compare',
          statusText: 'rear ← 3',
        })
      );

      slots[2] = 45;
      steps.push(
        makeQueueStep({
          lineIndex: 14,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[3]': 45 },
          explanation: 'Τοποθέτηση 3ου στοιχείου: ΟΥ[3] ← 45.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 3,
          highlightStatus: 'found',
          statusText: 'Enqueue(45) → front = 1, rear = 3',
        })
      );

      // Dequeue
      steps.push(
        makeQueueStep({
          lineIndex: 16,
          stateKind: 'true',
          vars: { front, rear },
          explanation: 'Έλεγχος front > 0 (1 > 0) → ΑΛΗΘΗΣ: Θα εξαχθεί ο πρώτος (ΟΥ[1]).',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'compare',
          statusText: `Έτοιμο για εξαγωγή το ΟΥ[1] = ${x}`,
        })
      );

      const exVal = slots[front - 1]!;
      steps.push(
        makeQueueStep({
          lineIndex: 17,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          explanation: `Dequeue – Βήμα 1: Ανάγνωση του πρώτου στοιχείου εξ ← ΟΥ[1] (= ${exVal}).`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'found',
          statusText: `εξ ← ${exVal}`,
        })
      );

      front += 1;
      steps.push(
        makeQueueStep({
          lineIndex: 18,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          explanation: `Dequeue – Βήμα 2: Μετακίνηση front ← ${front}. Το ${exVal} (που μπήκε πρώτο) βγήκε πρώτο (FIFO)!`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: front - 1,
          highlightStatus: 'swap',
          forceValueAtSlot: front - 1,
          statusText: `Εξαγωγή ${exVal} (FIFO) · Νέο front = ${front}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 19,
          stateKind: 'neutral',
          vars: { εξ: exVal, front, rear },
          explanation: 'Τέλος δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
          slots: [...slots],
          front,
          rear,
          statusText: `Ολοκλήρωση Dequeue (front = ${front}, rear = ${rear})`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 20,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          outputs: [`${exVal} ${front} ${rear}`],
          explanation: `ΓΡΑΨΕ εξ, front, rear → εμφανίζει ${exVal} ${front} ${rear}.`,
          slots: [...slots],
          front,
          rear,
          statusText: `Έξοδος: ${exVal} ${front} ${rear}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 21,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          outputs: [`${exVal} ${front} ${rear}`],
          explanation: `Τερματισμός προγράμματος. Ενεργές θέσεις ουράς: [${front}..${rear}].`,
          slots: [...slots],
          front,
          rear,
          statusText: `Τέλος · Ενεργές θέσεις [${front}..${rear}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-empty-reset',
    title: 'Άδειασμα ουράς (front = rear)',
    summary:
      'Όταν εξάγουμε το τελευταίο στοιχείο (front = rear), επαναφέρουμε front ← 0 και rear ← 0 για να δηλώσουμε άδεια ουρά.',
    inputsSpec: [{ name: 'εξαγωγές', min: 1, max: 4, step: 1 }],
    presets: [
      { label: '3 εξαγωγές (αδειάζει!)', values: { εξαγωγές: 3 } },
      { label: '4 εξαγωγές (υποχείλιση)', values: { εξαγωγές: 4 } },
      { label: '2 εξαγωγές (μένει 1)', values: { εξαγωγές: 2 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Άδειασμα_Ουράς',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, i, εξαγωγές, εξ',
      'ΑΡΧΗ',
      '  ! Έστω ΟΥ = [10, 20, 30] με front = 1, rear = 3',
      '  ΔΙΑΒΑΣΕ εξαγωγές',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ εξαγωγές',
      '    ΑΝ front > 0 ΤΟΤΕ',
      '      εξ ← ΟΥ[front]',
      '      ΑΝ front = rear ΤΟΤΕ',
      '        front ← 0',
      '        rear ← 0',
      '      ΑΛΛΙΩΣ',
      '        front ← front + 1',
      '      ΤΕΛΟΣ_ΑΝ',
      '    ΑΛΛΙΩΣ',
      '      ΓΡΑΨΕ \'Άδεια ουρά (υποχείλιση)!\'',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Ουρά', out: 'Εξαγωγές' },
    buildSteps(values) {
      const k = Math.max(1, Math.min(5, Math.trunc(values.εξαγωγές ?? 3)));
      const slots: Array<number | null> = [10, 20, 30, null, null];
      let front = 1;
      let rear = 3;
      const printed: string[] = [];

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front, rear },
          explanation: 'Έναρξη προγράμματος με αρχική ουρά [10, 20, 30] (front = 1, rear = 3).',
          slots: [...slots],
          front,
          rear,
          statusText: 'Αρχική ουρά: [10, 20, 30] (front = 1, rear = 3)',
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'neutral',
          vars: { front, rear, εξαγωγές: k },
          explanation: `ΔΙΑΒΑΣΕ εξαγωγές: Θα επιχειρήσουμε ${k} διαδοχικές εξαγωγές (Dequeue).`,
          slots: [...slots],
          front,
          rear,
          statusText: `Είσοδος: εξαγωγές = ${k}`,
        }),
      ];

      for (let i = 1; i <= k; i++) {
        steps.push(
          makeQueueStep({
            lineIndex: 6,
            stateKind: 'neutral',
            vars: { i, εξαγωγές: k, front, rear },
            outputs: [...printed],
            explanation: `Επανάληψη i = ${i} από ${k}.`,
            slots: [...slots],
            front,
            rear,
            statusText: `Εξαγωγή #${i} από ${k}`,
          })
        );

        const hasItem = front > 0;
        steps.push(
          makeQueueStep({
            lineIndex: 7,
            stateKind: hasItem ? 'true' : 'false',
            vars: { i, front, rear },
            outputs: [...printed],
            explanation: hasItem
              ? `Έλεγχος front > 0 (${front} > 0) → ΑΛΗΘΗΣ: Υπάρχει στοιχείο προς εξαγωγή.`
              : 'Έλεγχος front > 0 (0 > 0) → ΨΕΥΔΗΣ: Η ουρά είναι κενή!',
            slots: [...slots],
            front,
            rear,
            highlightSlot: hasItem ? front : undefined,
            highlightStatus: 'compare',
            statusText: hasItem ? `Έτοιμο το ΟΥ[${front}] = ${slots[front - 1]}` : 'Άδεια ουρά (front = 0)',
          })
        );

        if (hasItem) {
          const outVal = slots[front - 1]!;
          const oldFront = front;
          steps.push(
            makeQueueStep({
              lineIndex: 8,
              stateKind: 'true',
              vars: { i, εξ: outVal, front, rear },
              outputs: [...printed],
              explanation: `Ανάγνωση πρώτου στοιχείου: εξ ← ΟΥ[${front}] (= ${outVal}).`,
              slots: [...slots],
              front,
              rear,
              highlightSlot: front,
              highlightStatus: 'found',
              statusText: `εξ ← ${outVal}`,
            })
          );

          const isLast = front === rear;
          steps.push(
            makeQueueStep({
              lineIndex: 9,
              stateKind: isLast ? 'true' : 'false',
              vars: { i, εξ: outVal, front, rear },
              outputs: [...printed],
              explanation: isLast
                ? `Έλεγχος front = rear (${front} = ${rear}) → ΑΛΗΘΗΣ: Ήταν το μοναδικό στοιχείο!`
                : `Έλεγχος front = rear (${front} = ${rear}) → ΨΕΥΔΗΣ: Απομένουν κι άλλα στοιχεία.`,
              slots: [...slots],
              front,
              rear,
              highlightSlot: front,
              highlightStatus: 'compare',
              statusText: isLast ? 'Τελευταίο στοιχείο → μηδενισμός δεικτών' : 'Υπάρχουν κι άλλα στοιχεία',
            })
          );

          if (isLast) {
            front = 0;
            steps.push(
              makeQueueStep({
                lineIndex: 10,
                stateKind: 'true',
                vars: { i, εξ: outVal, front, rear },
                outputs: [...printed],
                explanation: 'Επαναφορά δείκτη αρχής: front ← 0.',
                slots: [...slots],
                front,
                rear,
                highlightSlot: oldFront,
                highlightStatus: 'swap',
                forceValueAtSlot: oldFront,
                statusText: `Εξήχθη ${outVal} · front ← 0`,
              })
            );

            rear = 0;
            steps.push(
              makeQueueStep({
                lineIndex: 11,
                stateKind: 'true',
                vars: { i, εξ: outVal, front, rear },
                outputs: [...printed],
                explanation: 'Επαναφορά δείκτη τέλους: rear ← 0. Η ουρά είναι πλέον άδεια!',
                slots: [...slots],
                front,
                rear,
                statusText: `Εξήχθη το τελευταίο (${outVal}) → Άδεια ουρά (0, 0)`,
              })
            );
          } else {
            steps.push(
              makeQueueStep({
                lineIndex: 12,
                stateKind: 'neutral',
                vars: { i, εξ: outVal, front, rear },
                outputs: [...printed],
                explanation: 'Κλάδος ΑΛΛΙΩΣ: Θα προχωρήσει ο δείκτης front.',
                slots: [...slots],
                front,
                rear,
                statusText: 'Κλάδος ΑΛΛΙΩΣ',
              })
            );

            front += 1;
            steps.push(
              makeQueueStep({
                lineIndex: 13,
                stateKind: 'true',
                vars: { i, εξ: outVal, front, rear },
                outputs: [...printed],
                explanation: `Αύξηση δείκτη αρχής: front ← ${front} (rear = ${rear}).`,
                slots: [...slots],
                front,
                rear,
                highlightSlot: oldFront,
                highlightStatus: 'swap',
                forceValueAtSlot: oldFront,
                statusText: `Εξήχθη ${outVal} → Νέο front = ${front}`,
              })
            );
          }

          steps.push(
            makeQueueStep({
              lineIndex: 14,
              stateKind: 'neutral',
              vars: { i, εξ: outVal, front, rear },
              outputs: [...printed],
              explanation: 'Τέλος εσωτερικής δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
              slots: [...slots],
              front,
              rear,
              statusText: `front = ${front}, rear = ${rear}`,
            })
          );
        } else {
          steps.push(
            makeQueueStep({
              lineIndex: 15,
              stateKind: 'false',
              vars: { i, front: 0, rear: 0 },
              outputs: [...printed],
              explanation: 'Κλάδος ΑΛΛΙΩΣ: Δεν υπάρχει στοιχείο στην ουρά.',
              slots: [...slots],
              front,
              rear,
              statusText: 'Άδεια ουρά → Κλάδος ΑΛΛΙΩΣ',
            })
          );

          printed.push('Άδεια ουρά (υποχείλιση)!');
          steps.push(
            makeQueueStep({
              lineIndex: 16,
              stateKind: 'false',
              vars: { i, front: 0, rear: 0 },
              outputs: [...printed],
              explanation: 'ΓΡΑΨΕ μήνυμα υποχείλισης — δεν επιτρέπεται εξαγωγή από άδεια ουρά.',
              slots: [...slots],
              front,
              rear,
              statusText: 'Υποχείλιση: δεν υπάρχουν στοιχεία στην ουρά',
            })
          );
        }

        steps.push(
          makeQueueStep({
            lineIndex: 17,
            stateKind: 'neutral',
            vars: { i, front, rear },
            outputs: [...printed],
            explanation: 'Τέλος εξωτερικής δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
            slots: [...slots],
            front,
            rear,
            statusText: `Ολοκλήρωση ελέγχου i = ${i}`,
          })
        );

        steps.push(
          makeQueueStep({
            lineIndex: 18,
            stateKind: 'neutral',
            vars: { i, front, rear },
            outputs: [...printed],
            explanation: i < k ? `Τέλος επανάληψης i = ${i}.` : `Τέλος τελευταίας επανάληψης i = ${i}.`,
            slots: [...slots],
            front,
            rear,
            statusText: `Τέλος βήματος i = ${i}`,
          })
        );
      }

      steps.push(
        makeQueueStep({
          lineIndex: 19,
          stateKind: printed.length === 0 ? 'true' : 'false',
          vars: { front, rear },
          outputs: [...printed],
          explanation:
            front === 0
              ? 'Τερματισμός προγράμματος: Η ουρά άδειασε (front = 0, rear = 0).'
              : `Τερματισμός προγράμματος: Παραμένουν ενεργά στοιχεία στις θέσεις [${front}..${rear}].`,
          slots: [...slots],
          front,
          rear,
          statusText:
            front === 0 ? 'Τέλος · Άδεια ουρά (0, 0)' : `Τέλος · Ενεργές θέσεις [${front}..${rear}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-linear-overflow',
    title: 'Φαινόμενη υπερχείλιση γραμμικής',
    summary:
      'Στη γραμμική ουρά, αν rear = Ν ενώ έχουν αδειάσει οι πρώτες θέσεις (front > 1), αποτυγχάνει η απλή εισαγωγή!',
    inputsSpec: [{ name: 'νέο', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'νέο = 60', values: { νέο: 60 } },
      { label: 'νέο = 80', values: { νέο: 80 } },
      { label: 'νέο = 30', values: { νέο: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φαινόμενη_Υπερχείλιση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], rear, νέο',
      'ΑΡΧΗ',
      '  ! Έστω εξήχθησαν τα 10, 20 (front = 3, rear = 5) — οι θέσεις [1..2] άδειασαν',
      '  ΔΙΑΒΑΣΕ νέο',
      '  ΑΝ rear < 5 ΤΟΤΕ',
      '    rear ← rear + 1',
      '    ΟΥ[rear] ← νέο',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Γεμάτη ουρά!\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Διάγνωση' },
    buildSteps(values) {
      const nv = Math.trunc(values.νέο ?? 60);
      const slots: Array<number | null> = [10, 20, 35, 45, 55];
      return [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front: 3, rear: 5, 'Κενές μπροστά': 2 },
          explanation: 'Οι θέσεις [1..2] έχουν αδειάσει (front = 3), αλλά ο rear έφτασε στο τέλος του πίνακα (rear = 5).',
          slots,
          front: 3,
          rear: 5,
          statusText: 'Θέσεις [1..2] άδειες, αλλά rear = 5 (τέλος πίνακα)',
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'neutral',
          vars: { front: 3, rear: 5, νέο: nv },
          explanation: `ΔΙΑΒΑΣΕ νέο: Θέλουμε να εισάγουμε το στοιχείο ${nv}.`,
          slots,
          front: 3,
          rear: 5,
          statusText: `Είσοδος: νέο = ${nv}`,
          target: nv,
        }),
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'false',
          vars: { front: 3, rear: 5, Ν: 5, νέο: nv },
          explanation: 'Έλεγχος rear < 5 (5 < 5) → ΨΕΥΔΗΣ!',
          slots,
          front: 3,
          rear: 5,
          highlightSlot: 5,
          highlightStatus: 'compare',
          statusText: 'Έλεγχος rear < 5 → ΨΕΥΔΗΣ',
          target: nv,
        }),
        makeQueueStep({
          lineIndex: 9,
          stateKind: 'false',
          vars: { front: 3, rear: 5, νέο: nv },
          explanation: 'Κλάδος ΑΛΛΙΩΣ: Ο απλός αλγόριθμος θεωρεί την ουρά γεμάτη παρότι υπάρχουν 2 κενές θέσεις αριστερά!',
          slots,
          front: 3,
          rear: 5,
          highlightSlot: 5,
          highlightStatus: 'swap',
          statusText: 'Κλάδος ΑΛΛΙΩΣ (φαινόμενη υπερχείλιση)',
          target: nv,
        }),
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'false',
          vars: { front: 3, rear: 5, νέο: nv },
          outputs: ['Γεμάτη ουρά!'],
          explanation: `Το ${nv} απορρίπτεται παρότι η ουρά έχει μόνο 3 στοιχεία. Αυτή είναι η φαινόμενη υπερχείλιση — λύνεται με ολίσθηση στοιχείων αριστερά (επόμενο παράδειγμα)!`,
          slots,
          front: 3,
          rear: 5,
          statusText: 'Φαινόμενη υπερχείλιση! Απαιτείται ολίσθηση αριστερά',
          target: nv,
        }),
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'neutral',
          vars: { front: 3, rear: 5, νέο: nv },
          outputs: ['Γεμάτη ουρά!'],
          explanation: 'Τέλος δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
          slots,
          front: 3,
          rear: 5,
          statusText: 'Τέλος ελέγχου',
        }),
        makeQueueStep({
          lineIndex: 12,
          stateKind: 'false',
          vars: { front: 3, rear: 5, νέο: nv },
          outputs: ['Γεμάτη ουρά!'],
          explanation: 'Τερματισμός προγράμματος.',
          slots,
          front: 3,
          rear: 5,
          statusText: `Τέλος · Το ${nv} δεν εισήχθη λόγω φαινόμενης υπερχείλισης`,
        }),
      ];
    },
  },
  {
    id: 'queue-enqueue-shift-left',
    title: 'Εισαγωγή με ολίσθηση αριστερά (αν υπάρχουν θέσεις)',
    summary:
      'Λύση φαινόμενης υπερχείλισης: αν rear = Ν και υπάρχουν κενές θέσεις αριστερά (front > 1), ολισθαίνουμε τα στοιχεία στην αρχή του πίνακα και εισάγουμε το νέο στοιχείο!',
    inputsSpec: [
      { name: 'σενάριο', min: 1, max: 3, step: 1 },
      { name: 'νέο', min: 60, max: 90, step: 10 },
    ],
    presets: [
      { label: '1: Ολίσθηση (front=3, rear=5)', values: { σενάριο: 1, νέο: 60 } },
      { label: '2: Γεμάτη (front=1, rear=5)', values: { σενάριο: 2, νέο: 70 } },
      { label: '3: Χωράει δεξιά (front=2, rear=4)', values: { σενάριο: 3, νέο: 80 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_Με_Ολίσθηση_Αριστερά',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, i, μετατ, νέο',
      'ΑΡΧΗ',
      '  ! Σενάριο 1: ΟΥ = [—, —, 35, 45, 55], front = 3, rear = 5',
      '  ΔΙΑΒΑΣΕ νέο',
      '  ΑΝ rear = 5 ΚΑΙ front = 1 ΤΟΤΕ',
      '    ΓΡΑΨΕ \'Πραγματική υπερχείλιση: γεμάτη ουρά!\'',
      '  ΑΛΛΙΩΣ',
      '    ΑΝ rear = 5 ΚΑΙ front > 1 ΤΟΤΕ',
      '      μετατ ← front - 1',
      '      ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear',
      '        ΟΥ[i - μετατ] ← ΟΥ[i]',
      '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '      front ← 1',
      '      rear ← rear - μετατ',
      '    ΤΕΛΟΣ_ΑΝ',
      '    ΑΝ front = 0 ΤΟΤΕ',
      '      front ← 1',
      '    ΤΕΛΟΣ_ΑΝ',
      '    rear ← rear + 1',
      '    ΟΥ[rear] ← νέο',
      '    ΓΡΑΨΕ \'Εισήχθη το:\', νέο',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => {
      const sc = Math.max(1, Math.min(3, Math.trunc(values.σενάριο ?? 1)));
      const comment =
        sc === 1
          ? '  ! Σενάριο 1: ΟΥ = [—, —, 35, 45, 55], front = 3, rear = 5'
          : sc === 2
            ? '  ! Σενάριο 2: ΟΥ = [15, 25, 35, 45, 55], front = 1, rear = 5'
            : '  ! Σενάριο 3: ΟΥ = [—, 25, 35, 45, —], front = 2, rear = 4';
      return [
        'ΠΡΟΓΡΑΜΜΑ Εισαγωγή_Με_Ολίσθηση_Αριστερά',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, i, μετατ, νέο',
        'ΑΡΧΗ',
        comment,
        '  ΔΙΑΒΑΣΕ νέο',
        '  ΑΝ rear = 5 ΚΑΙ front = 1 ΤΟΤΕ',
        '    ΓΡΑΨΕ \'Πραγματική υπερχείλιση: γεμάτη ουρά!\'',
        '  ΑΛΛΙΩΣ',
        '    ΑΝ rear = 5 ΚΑΙ front > 1 ΤΟΤΕ',
        '      μετατ ← front - 1',
        '      ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear',
        '        ΟΥ[i - μετατ] ← ΟΥ[i]',
        '      ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '      front ← 1',
        '      rear ← rear - μετατ',
        '    ΤΕΛΟΣ_ΑΝ',
        '    ΑΝ front = 0 ΤΟΤΕ',
        '      front ← 1',
        '    ΤΕΛΟΣ_ΑΝ',
        '    rear ← rear + 1',
        '    ΟΥ[rear] ← νέο',
        '    ΓΡΑΨΕ \'Εισήχθη το:\', νέο',
        '  ΤΕΛΟΣ_ΑΝ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Αποτέλεσμα' },
    buildSteps(values) {
      const sc = Math.max(1, Math.min(3, Math.trunc(values.σενάριο ?? 1)));
      const nv = Math.trunc(values.νέο ?? 60);
      const cap = 5;

      const slots: Array<number | null> =
        sc === 1
          ? [null, null, 35, 45, 55]
          : sc === 2
            ? [15, 25, 35, 45, 55]
            : [null, 25, 35, 45, null];
      let front = sc === 1 ? 3 : sc === 2 ? 1 : 2;
      let rear = sc === 3 ? 4 : 5;
      const outs: string[] = [];

      const initialNote =
        sc === 1
          ? 'Υπάρχουν 2 κενές θέσεις αριστερά [1..2], αλλά rear = 5.'
          : sc === 2
            ? 'Όλες οι 5 θέσεις είναι κατειλημμένες (front = 1, rear = 5).'
            : 'Υπάρχει ελεύθερη θέση δεξιά (ΟΥ[5]), αφού rear = 4 < 5.';

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front, rear, 'Διαθέσιμες θέσεις': cap - (rear - front + 1) },
          explanation: `Έναρξη προγράμματος. ${initialNote}`,
          slots: [...slots],
          front,
          rear,
          statusText: `Αρχική κατάσταση: front = ${front}, rear = ${rear}`,
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'neutral',
          vars: { front, rear, νέο: nv },
          explanation: `ΔΙΑΒΑΣΕ νέο: Θέλουμε να εισάγουμε το στοιχείο ${nv} στην ουρά.`,
          slots: [...slots],
          front,
          rear,
          statusText: `Είσοδος: νέο = ${nv}`,
          target: nv,
        }),
      ];

      const trulyFull = rear === cap && front === 1;
      steps.push(
        makeQueueStep({
          lineIndex: 6,
          stateKind: trulyFull ? 'true' : 'false',
          vars: { front, rear, νέο: nv },
          explanation: trulyFull
            ? 'Έλεγχος rear = 5 ΚΑΙ front = 1 → ΑΛΗΘΗΣ: Δεν υπάρχει καμία διαθέσιμη θέση ούτε αριστερά ούτε δεξιά!'
            : `Έλεγχος rear = 5 ΚΑΙ front = 1 (rear=${rear}, front=${front}) → ΨΕΥΔΗΣ: Υπάρχει διαθέσιμος χώρος.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: rear,
          highlightStatus: trulyFull ? 'swap' : 'compare',
          statusText: trulyFull ? 'Πραγματική υπερχείλιση (5/5 θέσεις γεμάτες)' : 'Υπάρχουν διαθέσιμες θέσεις!',
          target: nv,
        })
      );

      if (trulyFull) {
        outs.push('Πραγματική υπερχείλιση: γεμάτη ουρά!');
        steps.push(
          makeQueueStep({
            lineIndex: 7,
            stateKind: 'false',
            vars: { front, rear, νέο: nv },
            outputs: [...outs],
            explanation: `ΓΡΑΨΕ 'Πραγματική υπερχείλιση: γεμάτη ουρά!' — Δεν χωράει το ${nv} ακόμα κι αν κάναμε ολίσθηση.`,
            slots: [...slots],
            front,
            rear,
            highlightSlot: 1,
            highlightStatus: 'swap',
            statusText: `Απορρίφθηκε το ${nv} (καμία κενή θέση)`,
            target: nv,
          })
        );
      } else {
        steps.push(
          makeQueueStep({
            lineIndex: 8,
            stateKind: 'true',
            vars: { front, rear, νέο: nv },
            explanation: 'Κλάδος ΑΛΛΙΩΣ: Η ουρά δεν είναι πραγματικά γεμάτη.',
            slots: [...slots],
            front,
            rear,
            statusText: 'Κλάδος ΑΛΛΙΩΣ → έλεγχος ανάγκης ολίσθησης',
            target: nv,
          })
        );

        const needShift = rear === cap && front > 1;
        steps.push(
          makeQueueStep({
            lineIndex: 9,
            stateKind: needShift ? 'true' : 'false',
            vars: { front, rear, νέο: nv },
            explanation: needShift
              ? `Έλεγχος rear = 5 ΚΑΙ front > 1 (${rear} = 5 ΚΑΙ ${front} > 1) → ΑΛΗΘΗΣ: Υπάρχουν ${front - 1} διαθέσιμες θέσεις αριστερά! Εκτελούμε ολίσθηση.`
              : `Έλεγχος rear = 5 ΚΑΙ front > 1 (rear = ${rear} < 5) → ΨΕΥΔΗΣ: Χωράει απευθείας δεξιά, δεν χρειάζεται ολίσθηση!`,
            slots: [...slots],
            front,
            rear,
            highlightSlot: needShift ? 1 : rear + 1,
            highlightStatus: 'compare',
            statusText: needShift
              ? `Χρειάζεται ολίσθηση αριστερά κατά ${front - 1} θέσεις`
              : `Ελεύθερη η θέση ΟΥ[${rear + 1}] — χωρίς ολίσθηση`,
            target: nv,
          })
        );

        if (needShift) {
          const offset = front - 1;
          steps.push(
            makeQueueStep({
              lineIndex: 10,
              stateKind: 'true',
              vars: { front, rear, μετατ: offset, νέο: nv },
              explanation: `Υπολογισμός μετατόπισης: μετατ ← front - 1 = ${front} - 1 = ${offset} θέσεις αριστερά.`,
              slots: [...slots],
              front,
              rear,
              statusText: `μετατ = ${offset} (κενές θέσεις αριστερά)`,
              target: nv,
            })
          );

          const shiftedSlots: number[] = [];
          for (let i = front; i <= rear; i++) {
            const dest = i - offset;
            steps.push(
              makeQueueStep({
                lineIndex: 11,
                stateKind: 'neutral',
                vars: { i, front, rear, μετατ: offset, 'Προορισμός': dest },
                explanation: `Επανάληψη i = ${i} (από ${front} μέχρι ${rear}): θα μεταφερθεί το ΟΥ[${i}] = ${slots[i - 1]} στη θέση ΟΥ[${dest}].`,
                slots: [...slots],
                front,
                rear,
                highlightSlot: i,
                highlightStatus: 'compare',
                forceVisibleSlots: [...shiftedSlots],
                statusText: `Μεταφορά από ΟΥ[${i}] στη θέση ΟΥ[${dest}]`,
                target: nv,
              })
            );

            slots[dest - 1] = slots[i - 1];
            shiftedSlots.push(dest);
            steps.push(
              makeQueueStep({
                lineIndex: 12,
                stateKind: 'true',
                vars: { i, μετατ: offset, [`ΟΥ[${dest}]`]: slots[dest - 1]!, front, rear },
                explanation: `Ολίσθηση: ΟΥ[${i} - ${offset}] ← ΟΥ[${i}] → ΟΥ[${dest}] ← ${slots[dest - 1]}.`,
                slots: [...slots],
                front,
                rear,
                highlightSlot: dest,
                highlightStatus: 'found',
                forceVisibleSlots: [...shiftedSlots],
                statusText: `ΟΥ[${dest}] ← ${slots[dest - 1]} (ολίσθηση αριστερά)`,
                target: nv,
              })
            );

            steps.push(
              makeQueueStep({
                lineIndex: 13,
                stateKind: 'neutral',
                vars: { i, front, rear, μετατ: offset },
                explanation:
                  i < rear
                    ? `Τέλος επανάληψης i = ${i}. Επόμενο στοιχείο.`
                    : 'Ολοκληρώθηκε η μεταφορά όλων των στοιχείων στην αρχή του πίνακα!',
                slots: [...slots],
                front,
                rear,
                forceVisibleSlots: [...shiftedSlots],
                statusText: i < rear ? `Μετακινήθηκαν ${shiftedSlots.length} στοιχεία` : 'Όλα τα στοιχεία μετακινήθηκαν αριστερά!',
                target: nv,
              })
            );
          }

          front = 1;
          steps.push(
            makeQueueStep({
              lineIndex: 14,
              stateKind: 'true',
              vars: { front, rear, μετατ: offset, νέο: nv },
              explanation: 'Ενημέρωση δείκτη αρχής: front ← 1.',
              slots: [...slots],
              front,
              rear,
              highlightSlot: 1,
              highlightStatus: 'found',
              statusText: 'front ← 1',
              target: nv,
            })
          );

          rear = rear - offset;
          for (let k = rear; k < cap; k++) {
            slots[k] = null;
          }
          steps.push(
            makeQueueStep({
              lineIndex: 15,
              stateKind: 'true',
              vars: { front, rear, μετατ: offset, νέο: nv },
              explanation: `Ενημέρωση δείκτη τέλους: rear ← ${rear + offset} - ${offset} = ${rear}. Οι θέσεις [${rear + 1}..${cap}] είναι πλέον ελεύθερες!`,
              slots: [...slots],
              front,
              rear,
              highlightSlot: rear,
              highlightStatus: 'found',
              statusText: `rear ← ${rear} · Ελευθερώθηκαν ${offset} θέσεις δεξιά!`,
              target: nv,
            })
          );
        }

        steps.push(
          makeQueueStep({
            lineIndex: 16,
            stateKind: 'neutral',
            vars: { front, rear, νέο: nv },
            explanation: 'Τέλος ελέγχου ολίσθησης (ΤΕΛΟΣ_ΑΝ).',
            slots: [...slots],
            front,
            rear,
            statusText: `Έτοιμη για εισαγωγή (front = ${front}, rear = ${rear})`,
            target: nv,
          })
        );

        const isEmpty = front === 0;
        steps.push(
          makeQueueStep({
            lineIndex: 17,
            stateKind: isEmpty ? 'true' : 'false',
            vars: { front, rear, νέο: nv },
            explanation: `Έλεγχος front = 0 (${front} = 0) → ΨΕΥΔΗΣ (η ουρά δεν είναι άδεια).`,
            slots: [...slots],
            front,
            rear,
            statusText: `front = ${front} <> 0`,
            target: nv,
          })
        );

        steps.push(
          makeQueueStep({
            lineIndex: 19,
            stateKind: 'neutral',
            vars: { front, rear, νέο: nv },
            explanation: 'Τέλος ελέγχου άδειας ουράς (ΤΕΛΟΣ_ΑΝ).',
            slots: [...slots],
            front,
            rear,
            statusText: 'Συνέχεια στην εισαγωγή στο rear',
            target: nv,
          })
        );

        rear += 1;
        steps.push(
          makeQueueStep({
            lineIndex: 20,
            stateKind: 'true',
            vars: { front, rear, νέο: nv },
            explanation: `Αύξηση δείκτη τέλους: rear ← ${rear}.`,
            slots: [...slots],
            front,
            rear,
            highlightSlot: rear,
            highlightStatus: 'compare',
            statusText: `rear ← ${rear}`,
            target: nv,
          })
        );

        slots[rear - 1] = nv;
        steps.push(
          makeQueueStep({
            lineIndex: 21,
            stateKind: 'true',
            vars: { front, rear, [`ΟΥ[${rear}]`]: nv },
            explanation: `Εισαγωγή νέου στοιχείου: ΟΥ[${rear}] ← ${nv}!`,
            slots: [...slots],
            front,
            rear,
            highlightSlot: rear,
            highlightStatus: 'found',
            statusText: `Enqueue(${nv}) στη θέση ΟΥ[${rear}]!`,
            target: nv,
          })
        );

        outs.push(`Εισήχθη το: ${nv}`);
        steps.push(
          makeQueueStep({
            lineIndex: 22,
            stateKind: 'true',
            vars: { front, rear, νέο: nv },
            outputs: [...outs],
            explanation: `ΓΡΑΨΕ 'Εισήχθη το:', ${nv}.`,
            slots: [...slots],
            front,
            rear,
            highlightSlot: rear,
            highlightStatus: 'found',
            statusText: `Επιτυχής εισαγωγή του ${nv} (front = ${front}, rear = ${rear})`,
            target: nv,
          })
        );
      }

      steps.push(
        makeQueueStep({
          lineIndex: 23,
          stateKind: 'neutral',
          vars: { front, rear, νέο: nv },
          outputs: [...outs],
          explanation: 'Τέλος εξωτερικής δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
          slots: [...slots],
          front,
          rear,
          statusText: `front = ${front}, rear = ${rear}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 24,
          stateKind: trulyFull ? 'false' : 'true',
          vars: { front, rear, 'Ενεργά στοιχεία': rear - front + 1 },
          outputs: [...outs],
          explanation: trulyFull
            ? 'Τερματισμός προγράμματος: Η ουρά ήταν πραγματικά γεμάτη (5/5).'
            : `Τερματισμός προγράμματος: Το ${nv} εισήχθη επιτυχώς! Ενεργές θέσεις [${front}..${rear}].`,
          slots: [...slots],
          front,
          rear,
          statusText: trulyFull
            ? 'Τέλος · Πραγματική υπερχείλιση'
            : `Τέλος · Ενεργή ουρά στις θέσεις [${front}..${rear}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-shift-left',
    title: 'Εξαγωγή με ολίσθηση αριστερά',
    summary:
      'Εναλλακτική υλοποίηση ουράς (με σταθερό front = 1): κατά την εξαγωγή όλα τα υπόλοιπα στοιχεία μετακινούνται 1 θέση αριστερά!',
    inputsSpec: [{ name: 'ΟΥ1', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'ΟΥ1 = 10', values: { ΟΥ1: 10 } },
      { label: 'ΟΥ1 = 70', values: { ΟΥ1: 70 } },
      { label: 'ΟΥ1 = 30', values: { ΟΥ1: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Ουρά_Με_Ολίσθηση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], rear, i, εξ',
      'ΑΡΧΗ',
      '  ! Σταθερό front = 1: ΟΥ = [10, 25, 40, 55, 70], rear = 5',
      '  ΑΝ rear > 0 ΤΟΤΕ',
      '    εξ ← ΟΥ[1]',
      '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ rear - 1',
      '      ΟΥ[i] ← ΟΥ[i + 1]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '    rear ← rear - 1',
      '    ΓΡΑΨΕ εξ, rear',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => {
      const first = Math.trunc(values.ΟΥ1 ?? 10);
      return [
        'ΠΡΟΓΡΑΜΜΑ Ουρά_Με_Ολίσθηση',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], rear, i, εξ',
        'ΑΡΧΗ',
        `  ! Σταθερό front = 1: ΟΥ = [${first}, 25, 40, 55, 70], rear = 5`,
        '  ΑΝ rear > 0 ΤΟΤΕ',
        '    εξ ← ΟΥ[1]',
        '    ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ rear - 1',
        '      ΟΥ[i] ← ΟΥ[i + 1]',
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '    rear ← rear - 1',
        '    ΓΡΑΨΕ εξ, rear',
        '  ΤΕΛΟΣ_ΑΝ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Μετά την ολίσθηση' },
    buildSteps(values) {
      const first = Math.trunc(values.ΟΥ1 ?? 10);
      const slots: Array<number | null> = [first, 25, 40, 55, 70, null];
      let rear = 5;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { rear },
          explanation: `Έναρξη προγράμματος με ΟΥ = [${first}, 25, 40, 55, 70] και σταθερό front = 1 (rear = 5).`,
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Αρχική ουρά 5 στοιχείων (rear = ${rear})`,
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'true',
          vars: { rear },
          explanation: `Έλεγχος rear > 0 (${rear} > 0) → ΑΛΗΘΗΣ: Η ουρά δεν είναι άδεια.`,
          slots: [...slots],
          front: 1,
          rear,
          highlightSlot: 1,
          highlightStatus: 'compare',
          statusText: `Έλεγχος rear > 0 → ΑΛΗΘΗΣ`,
        }),
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { εξ: first, rear },
          explanation: `εξ ← ΟΥ[1] (= ${first}). Τώρα θα μετακινήσουμε τα στοιχεία 2..5 κατά 1 θέση αριστερά.`,
          slots: [...slots],
          front: 1,
          rear,
          highlightSlot: 1,
          highlightStatus: 'swap',
          statusText: `Εξαγωγή πρώτου ΟΥ[1] = ${first}`,
        }),
      ];

      for (let i = 1; i <= rear - 1; i++) {
        steps.push(
          makeQueueStep({
            lineIndex: 7,
            stateKind: 'neutral',
            vars: { i, rear, εξ: first },
            explanation: `Επανάληψη i = ${i} από ${rear - 1}: προετοιμασία αντιγραφής ΟΥ[${i + 1}] → ΟΥ[${i}].`,
            slots: [...slots],
            front: 1,
            rear,
            highlightSlot: i + 1,
            highlightStatus: 'compare',
            statusText: `Βήμα i = ${i}: ανάγνωση ΟΥ[${i + 1}] = ${slots[i]}`,
          })
        );

        slots[i - 1] = slots[i];
        steps.push(
          makeQueueStep({
            lineIndex: 8,
            stateKind: 'true',
            vars: { i, [`ΟΥ[${i}]`]: slots[i - 1]!, rear },
            explanation: `Ολίσθηση: ΟΥ[${i}] ← ΟΥ[${i + 1}] (= ${slots[i - 1]}).`,
            slots: [...slots],
            front: 1,
            rear,
            highlightSlot: i,
            highlightStatus: 'found',
            statusText: `Ολίσθηση: ΟΥ[${i}] ← ΟΥ[${i + 1}] (${slots[i - 1]})`,
          })
        );

        steps.push(
          makeQueueStep({
            lineIndex: 9,
            stateKind: 'neutral',
            vars: { i, rear },
            explanation: i < rear - 1 ? `Τέλος επανάληψης i = ${i}.` : 'Ολοκληρώθηκε η ολίσθηση όλων των στοιχείων!',
            slots: [...slots],
            front: 1,
            rear,
            statusText: `Τέλος βήματος i = ${i}`,
          })
        );
      }

      slots[rear - 1] = null;
      rear -= 1;
      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'true',
          vars: { εξ: first, rear },
          explanation: `rear ← ${rear}. Έτσι η ουρά παραμένει πάντα στις πρώτες ${rear} θέσεις του ΟΥ χωρίς φαινόμενη υπερχείλιση.`,
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Ολοκληρώθηκε η ολίσθηση! Νέο rear = ${rear}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'true',
          vars: { εξ: first, rear },
          outputs: [`${first} ${rear}`],
          explanation: `ΓΡΑΨΕ εξ, rear → εμφανίζει ${first} ${rear}.`,
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Έξοδος: εξ = ${first}, rear = ${rear}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 12,
          stateKind: 'neutral',
          vars: { εξ: first, rear },
          outputs: [`${first} ${rear}`],
          explanation: 'Τέλος δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Ενεργές θέσεις [1..${rear}]`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 13,
          stateKind: 'true',
          vars: { εξ: first, rear },
          outputs: [`${first} ${rear}`],
          explanation: 'Τερματισμός προγράμματος.',
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Τέλος: εξ = ${first}, rear = ${rear}`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-count-print',
    title: 'Πλήθος & εκτύπωση ουράς (front..rear)',
    summary:
      'Υπολογισμός πλήθους ενεργών στοιχείων (rear - front + 1) και σειριακή εμφάνισή τους από το front έως το rear.',
    inputsSpec: [{ name: 'front', min: 1, max: 3, step: 1 }],
    presets: [
      { label: 'front = 2 (4 στοιχεία)', values: { front: 2 } },
      { label: 'front = 1 (5 στοιχεία)', values: { front: 1 } },
      { label: 'front = 3 (3 στοιχεία)', values: { front: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Ουράς',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], front, rear, πλ, i',
      'ΑΡΧΗ',
      '  ! Έστω ΟΥ = [11, 22, 33, 44, 55] με front = 2, rear = 5',
      '  ΑΝ front > 0 ΤΟΤΕ',
      '    πλ ← rear - front + 1',
      '    ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear',
      '      ΓΡΑΨΕ ΟΥ[i]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    getLines: (values) => {
      const f = Math.max(1, Math.min(3, Math.trunc(values.front ?? 2)));
      return [
        'ΠΡΟΓΡΑΜΜΑ Προσπέλαση_Ουράς',
        'ΜΕΤΑΒΛΗΤΕΣ',
        '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], front, rear, πλ, i',
        'ΑΡΧΗ',
        `  ! Έστω ΟΥ = [11, 22, 33, 44, 55] με front = ${f}, rear = 5`,
        '  ΑΝ front > 0 ΤΟΤΕ',
        '    πλ ← rear - front + 1',
        '    ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear',
        '      ΓΡΑΨΕ ΟΥ[i]',
        '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
        '  ΤΕΛΟΣ_ΑΝ',
        'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
      ];
    },
    labels: { kind: 'array-animation', input: 'Ουρά', out: 'Στοιχεία' },
    buildSteps(values) {
      const front = Math.max(1, Math.min(3, Math.trunc(values.front ?? 2)));
      const rear = 5;
      const slots: Array<number | null> = [11, 22, 33, 44, 55, null];
      const count = rear - front + 1;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front, rear },
          explanation: `Έναρξη προγράμματος με front = ${front} και rear = ${rear}.`,
          slots,
          front,
          rear,
          statusText: `Ενεργή ουρά στις θέσεις [${front}..${rear}]`,
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'true',
          vars: { front, rear },
          explanation: `Έλεγχος front > 0 (${front} > 0) → ΑΛΗΘΗΣ: Η ουρά δεν είναι κενή.`,
          slots,
          front,
          rear,
          highlightSlot: front,
          highlightStatus: 'compare',
          statusText: `Ενεργά στοιχεία στις θέσεις [${front}..${rear}]`,
        }),
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { front, rear, πλ: count },
          explanation: `πλ ← rear - front + 1 = ${rear} - ${front} + 1 = ${count} ενεργά στοιχεία.`,
          slots,
          front,
          rear,
          statusText: `Πλήθος ενεργών στοιχείων: πλ = ${count}`,
        }),
      ];

      const printed: string[] = [];
      for (let i = front; i <= rear; i++) {
        steps.push(
          makeQueueStep({
            lineIndex: 7,
            stateKind: 'neutral',
            vars: { front, rear, πλ: count, i },
            outputs: [...printed],
            explanation: `Επανάληψη i = ${i} (από front = ${front} μέχρι rear = ${rear}).`,
            slots,
            front,
            rear,
            highlightSlot: i,
            highlightStatus: 'compare',
            statusText: `Επίσκεψη θέσης i = ${i}`,
          })
        );

        printed.push(String(slots[i - 1]!));
        steps.push(
          makeQueueStep({
            lineIndex: 8,
            stateKind: 'true',
            vars: { front, rear, πλ: count, i, [`ΟΥ[${i}]`]: slots[i - 1]! },
            outputs: [...printed],
            explanation: `ΓΡΑΨΕ ΟΥ[${i}] → εμφανίζει ${slots[i - 1]}.`,
            slots,
            front,
            rear,
            highlightSlot: i,
            highlightStatus: 'found',
            statusText: `Εκτύπωση ΟΥ[${i}] = ${slots[i - 1]}`,
          })
        );

        steps.push(
          makeQueueStep({
            lineIndex: 9,
            stateKind: 'neutral',
            vars: { front, rear, πλ: count, i },
            outputs: [...printed],
            explanation: i < rear ? `Τέλος επανάληψης i = ${i}.` : `Τέλος επανάληψης i = ${rear} (έφτασε στο rear).`,
            slots,
            front,
            rear,
            statusText: `Τέλος βήματος i = ${i}`,
          })
        );
      }

      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'neutral',
          vars: { front, rear, πλ: count },
          outputs: [...printed],
          explanation: 'Τέλος δομής επιλογής (ΤΕΛΟΣ_ΑΝ).',
          slots,
          front,
          rear,
          statusText: `Εμφανίστηκαν ${count} στοιχεία`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'true',
          vars: { front, rear, πλ: count },
          outputs: [...printed],
          explanation: `Τερματισμός προγράμματος. Εμφανίστηκαν τα [${printed.join(', ')}] (πλήθος ${count}).`,
          slots,
          front,
          rear,
          statusText: `Τέλος · [${printed.join(', ')}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-service-sim',
    title: 'Προσομοίωση εξυπηρέτησης πελατών',
    summary:
      'Αριθμοί προτεραιότητας 101..103 μπαίνουν σε ουρά: κάθε εξυπηρέτηση προχωρά το front, ενώ νέοι πελάτες μπαίνουν στο rear.',
    inputsSpec: [{ name: 'νέος_αρ', min: 105, max: 120, step: 5 }],
    presets: [
      { label: 'νέος_αρ = 105', values: { νέος_αρ: 105 } },
      { label: 'νέος_αρ = 110', values: { νέος_αρ: 110 } },
      { label: 'νέος_αρ = 120', values: { νέος_αρ: 120 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Εξυπηρέτηση_Ταμείου',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[6], front, rear, νέος_αρ, εξυπ',
      'ΑΡΧΗ',
      '  ! 3 πελάτες περιμένουν: [101, 102, 103]',
      '  ΔΙΑΒΑΣΕ νέος_αρ',
      '  front ← 1',
      '  rear ← 3',
      '  εξυπ ← ΟΥ[front]',
      '  front ← front + 1',
      '  rear ← rear + 1',
      '  ΟΥ[rear] ← νέος_αρ',
      '  εξυπ ← ΟΥ[front]',
      '  front ← front + 1',
      '  rear ← rear + 1',
      '  ΟΥ[rear] ← νέος_αρ + 1',
      '  ΓΡΑΨΕ \'Τρέχων επόμενος:\', ΟΥ[front]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Πελάτες', out: 'Εξυπηρέτηση' },
    buildSteps(values) {
      const nAr = Math.trunc(values.νέος_αρ ?? 105);
      const slots: Array<number | null> = [101, 102, 103, null, null, null];
      let front = 0;
      let rear = 0;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 3,
          stateKind: 'neutral',
          vars: { front: '-', rear: '-' },
          explanation: 'Έναρξη προγράμματος Εξυπηρέτηση_Ταμείου. Στον πίνακα βρίσκονται οι πελάτες #101, #102, #103.',
          slots: [...slots],
          front,
          rear,
          forceVisibleSlots: [1, 2, 3],
          statusText: 'Έναρξη προσομοίωσης ταμείου',
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'neutral',
          vars: { νέος_αρ: nAr },
          explanation: `ΔΙΑΒΑΣΕ νέος_αρ: Ο αριθμός προτεραιότητας της πρώτης νέας άφιξης είναι #${nAr}.`,
          slots: [...slots],
          front,
          rear,
          forceVisibleSlots: [1, 2, 3],
          statusText: `Είσοδος: νέος_αρ = #${nAr}`,
        }),
      ];

      front = 1;
      steps.push(
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'neutral',
          vars: { front, rear: '-', νέος_αρ: nAr },
          explanation: 'Αρχικοποίηση δείκτη αρχής: front ← 1 (#101).',
          slots: [...slots],
          front,
          rear,
          forceVisibleSlots: [1, 2, 3],
          highlightSlot: 1,
          highlightStatus: 'compare',
          statusText: 'front ← 1',
        })
      );

      rear = 3;
      steps.push(
        makeQueueStep({
          lineIndex: 7,
          stateKind: 'neutral',
          vars: { front, rear, νέος_αρ: nAr },
          explanation: 'Αρχικοποίηση δείκτη τέλους: rear ← 3. Αναμένουν οι [#101, #102, #103].',
          slots: [...slots],
          front,
          rear,
          statusText: 'Αναμονή πελατών: [#101, #102, #103]',
        })
      );

      // Serve 101
      const s1 = slots[front - 1]!;
      steps.push(
        makeQueueStep({
          lineIndex: 8,
          stateKind: 'true',
          vars: { εξυπ: s1, front, rear },
          explanation: `Κλήση πρώτου πελάτη: εξυπ ← ΟΥ[1] (= #${s1}).`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'found',
          statusText: `Κλήση πελάτη #${s1}`,
        })
      );

      front = 2;
      steps.push(
        makeQueueStep({
          lineIndex: 9,
          stateKind: 'true',
          vars: { εξυπ: s1, front, rear },
          explanation: 'Ο δείκτης front προχωρά στη θέση 2 (επόμενος ο #102).',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'swap',
          forceValueAtSlot: 1,
          statusText: 'Εξυπηρέτηση #101 · Επόμενος στο ταμείο: #102',
        })
      );

      // Enqueue new customer
      rear = 4;
      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'neutral',
          vars: { front, rear, νέος_αρ: nAr },
          explanation: 'Νέα άφιξη: προχωράμε το rear ← 4.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 4,
          highlightStatus: 'compare',
          statusText: 'rear ← 4',
        })
      );

      slots[3] = nAr;
      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[4]': nAr },
          explanation: `Εισαγωγή νέου πελάτη στο πίσω μέρος: ΟΥ[4] ← #${nAr}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 4,
          highlightStatus: 'found',
          statusText: `Άφιξη πελάτη #${nAr} (rear = 4)`,
        })
      );

      // Serve 102
      const s2 = slots[front - 1]!;
      steps.push(
        makeQueueStep({
          lineIndex: 12,
          stateKind: 'true',
          vars: { εξυπ: s2, front, rear },
          explanation: `Κλήση επόμενου πελάτη: εξυπ ← ΟΥ[2] (= #${s2}).`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'found',
          statusText: `Κλήση πελάτη #${s2}`,
        })
      );

      front = 3;
      steps.push(
        makeQueueStep({
          lineIndex: 13,
          stateKind: 'true',
          vars: { εξυπ: s2, front, rear },
          explanation: 'Ο δείκτης front προχωρά στη θέση 3 (επόμενος ο #103).',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'swap',
          forceValueAtSlot: 2,
          statusText: 'Εξυπηρέτηση #102 · Επόμενος: #103',
        })
      );

      // Enqueue second new customer
      rear = 5;
      steps.push(
        makeQueueStep({
          lineIndex: 14,
          stateKind: 'neutral',
          vars: { front, rear },
          explanation: 'Δεύτερη νέα άφιξη: προχωράμε το rear ← 5.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 5,
          highlightStatus: 'compare',
          statusText: 'rear ← 5',
        })
      );

      slots[4] = nAr + 1;
      steps.push(
        makeQueueStep({
          lineIndex: 15,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[5]': nAr + 1 },
          explanation: `Άφιξη πελάτη #${nAr + 1}: ΟΥ[5] ← #${nAr + 1}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 5,
          highlightStatus: 'found',
          statusText: `Άφιξη πελάτη #${nAr + 1} (rear = 5)`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 16,
          stateKind: 'true',
          vars: { front, rear, 'Επόμενος': slots[front - 1]! },
          outputs: [`Τρέχων επόμενος: ${slots[front - 1]}`],
          explanation: `ΓΡΑΨΕ 'Τρέχων επόμενος:', ΟΥ[${front}] → #${slots[front - 1]}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: front,
          highlightStatus: 'compare',
          statusText: `Στην ουρά: [103, ${nAr}, ${nAr + 1}] · Επόμενος: #${slots[front - 1]}`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 17,
          stateKind: 'true',
          vars: { front, rear, 'Επόμενος': slots[front - 1]! },
          outputs: [`Τρέχων επόμενος: ${slots[front - 1]}`],
          explanation: `Τερματισμός προγράμματος. Ενεργοί στην ουρά: [#103, #${nAr}, #${nAr + 1}].`,
          slots: [...slots],
          front,
          rear,
          statusText: `Τέλος · Επόμενος: #${slots[front - 1]}`,
        })
      );
      return steps;
    },
  },
];

export const ARRAY_QUEUE_UNIT: UnitContent = {
  id: 'array-queue',
  shortTitle: 'Ουρά (FIFO)',
  title: 'Ουρά (Queue — FIFO) με Μονοδιάστατο Πίνακα',
  subtitle:
    'Υλοποίηση ουράς σε πίνακα ΟΥ[Ν] με δείκτες front (εμπρός) και rear (πίσω): εισαγωγή (Enqueue), εξαγωγή (Dequeue), άδειασμα, φαινόμενη υπερχείλιση και ολίσθηση στοιχείων αριστερά.',
  syntaxTitle: '1. Βασικές Λειτουργίες Γραμμικής Ουράς ΟΥ[Ν]',
  syntaxCode: `! Αρχικοποίηση:
front ← 0
rear ← 0

! Εισαγωγή (Enqueue):
ΑΝ rear = Ν ΤΟΤΕ
  ΓΡΑΨΕ 'Γεμάτη ουρά'
ΑΛΛΙΩΣ
  ΑΝ front = 0 ΚΑΙ rear = 0 ΤΟΤΕ
    front ← 1
    rear ← 1
    ΟΥ[rear] ← στοιχείο
  ΑΛΛΙΩΣ
    rear ← rear + 1
    ΟΥ[rear] ← στοιχείο
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΑΝ

! Εξαγωγή (Dequeue):
ΑΝ front = 0 ΚΑΙ rear = 0 ΤΟΤΕ
  ΓΡΑΨΕ 'Άδεια ουρά'
ΑΛΛΙΩΣ
  ΑΝ front = rear ΤΟΤΕ
    ΓΡΑΨΕ ΟΥ[front]
    front ← 0
    rear ← 0
  ΑΛΛΙΩΣ
    ΓΡΑΨΕ ΟΥ[front]
    front ← front + 1
  ΤΕΛΟΣ_ΑΝ
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Η Ουρά ακολουθεί την αρχή FIFO (First-In, First-Out): το πρώτο στοιχείο που μπαίνει από το πίσω άκρο (rear) είναι το πρώτο που βγαίνει από το μπροστινό άκρο (front). Όταν εξαχθεί το μοναδικό στοιχείο (front = rear), μηδενίζουμε και τους δύο δείκτες (front ← 0, rear ← 0). Στη γραμμική υλοποίηση, αν rear = Ν ενώ έχουν αδειάσει μπροστινές θέσεις (front > 1), προκύπτει φαινόμενη υπερχείλιση· αυτή αντιμετωπίζεται είτε με ολίσθηση των στοιχείων αριστερά είτε με χρήση Κυκλικής Ουράς (όπου μετά τη θέση Ν ο δείκτης επιστρέφει στη θέση 1).',
  secondaryTheory: {
    title: '2. Σύνοψη Συνθηκών & Μεθόδων Ουράς ΟΥ[Ν]',
    headers: ['Τύπος / Κατάσταση', 'Συνθήκη / Τύπος στη ΓΛΩΣΣΑ', 'Σημείωση Πανελλαδικών'],
    rows: [
      { cells: ['Άδεια ουρά', 'front = 0 ΚΑΙ rear = 0', 'Καμία εξαγωγή (υποχείλιση)'], monoColumns: [1] },
      { cells: ['Εισαγωγή πρώτου στοιχείου', 'ΑΝ front = 0 ΚΑΙ rear = 0 ΤΟΤΕ', 'Θέτει front ← 1 και rear ← 1'], monoColumns: [1] },
      { cells: ['Εξαγωγή τελευταίου στοιχείου', 'ΑΝ front = rear ΤΟΤΕ', 'Επαναφέρει front ← 0 και rear ← 0'], monoColumns: [1] },
      { cells: ['Φαινόμενη υπερχείλιση', 'rear = Ν ΚΑΙ front > 1', 'Κενές θέσεις μπροστά αλλά rear = Ν · λύση με ολίσθηση αριστερά ή Κυκλική Ουρά'], monoColumns: [1] },
      { cells: ['Ολίσθηση στην εισαγωγή', 'ΟΥ[i - (front - 1)] ← ΟΥ[i]', 'Μετακίνηση αριστερά μόνο όταν rear = Ν και front > 1'], monoColumns: [1] },
      { cells: ['Ολίσθηση στην εξαγωγή (front = 1)', 'ΟΥ[i] ← ΟΥ[i + 1], rear ← rear - 1', 'Εναλλακτική υλοποίηση με σταθερή αρχή στη θέση 1 (συμπλ.: O(n))'], monoColumns: [1] },
      { cells: ['Κυκλική Ουρά (§2.4.2)', 'Μετά τη θέση Ν επιστροφή στη θέση 1', 'Αποφεύγει τις μετατοπίσεις στοιχείων · αξιοποιεί τις άδειες μπροστινές θέσεις'], monoColumns: [1] },
      { cells: ['Ενεργά στοιχεία / Βήματα', 'Πλήθος = rear - front + 1 (front > 0)', 'Σταθερά βήματα σε Enqueue / Dequeue με δείκτες (συμπλ.: O(1))'], monoColumns: [1] },
    ],
  },
  examples: QUEUE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Ξεχασμένος μηδενισμός (front ← 0, rear ← 0) όταν front = rear',
      description:
        'Αν εξαχθεί το τελευταίο στοιχείο (front = rear) και αυξήσουμε απλώς front ← front + 1, τότε γίνεται front > rear και ο πίνακας φαίνεται ακόμα μη-κενός!',
      badCode: `εξ ← ΟΥ[front]
front ← front + 1 ! Αν front=rear γίνεται front > rear!`,
      goodCode: `εξ ← ΟΥ[front]
ΑΝ front = rear ΤΟΤΕ
  front ← 0
  rear ← 0
ΑΛΛΙΩΣ
  front ← front + 1
ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Το front μένει 0 κατά την 1η εισαγωγή',
      description:
        'Ξεκινώντας με front ← 0 και rear ← 0, όταν μπει το 1ο στοιχείο στο ΟΥ[1] ΠΡΕΠΕΙ να τεθεί και front ← 1.',
      badCode: `rear ← rear + 1
ΟΥ[rear] ← χ ! Ξεχάστηκε το front ← 1`,
      goodCode: `ΑΝ front = 0 ΚΑΙ rear = 0 ΤΟΤΕ
  front ← 1
  rear ← 1
  ΟΥ[rear] ← χ
ΑΛΛΙΩΣ
  rear ← rear + 1
  ΟΥ[rear] ← χ
ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Προσπέλαση όλου του πίνακα ΟΥ[Ν] αντί front..rear',
      description:
        'Οι παλιές τιμές στις θέσεις 1..front-1 παραμένουν στη μνήμη μετά την εξαγωγή, παρότι δεν ανήκουν στην ουρά. Η επεξεργασία γίνεται αυστηρά από front έως rear.',
      badCode: `ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ Ν
  ΓΡΑΨΕ ΟΥ[i] ! Εμφανίζει και παλιά/άδεια στοιχεία!
ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ`,
      goodCode: `ΑΝ front > 0 ΤΟΤΕ
  ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear
    ΓΡΑΨΕ ΟΥ[i]
  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ
ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση άκρων FIFO (front/rear) με LIFO (top)',
      description:
        'Στην ουρά ΠΟΤΕ δεν εξάγουμε από το rear: το enqueue αυξάνει το rear, ενώ το dequeue διαβάζει από το front και αυξάνει το front.',
      badCode: `! Λάθος εξαγωγή (αυτό είναι Στοίβα!):
εξ ← ΟΥ[rear]
rear ← rear - 1`,
      goodCode: `! Σωστή FIFO εξαγωγή:
εξ ← ΟΥ[front]`,
    },
    {
      title: 'Παγίδα 5: Έλεγχος ΑΝ front <= rear χωρίς front <> 0',
      description:
        'Με front = 0, rear = 0 για άδεια ουρά, αν ελέγξουμε μόνο ΑΝ front <= rear ΤΟΤΕ, για 0 <= 0 είναι ΑΛΗΘΗΣ και προσπαθεί να διαβάσει ΟΥ[0]! Γι’ αυτό ελέγχουμε front = 0 ΚΑΙ rear = 0 (ή (front <= rear) ΚΑΙ (front <> 0)).',
      badCode: `ΑΝ front <= rear ΤΟΤΕ
  εξ ← ΟΥ[front]  ! Όταν 0<=0 διαβάζει ΟΥ[0]!
ΤΕΛΟΣ_ΑΝ`,
      goodCode: `ΑΝ (front <= rear) ΚΑΙ (front <> 0) ΤΟΤΕ
  εξ ← ΟΥ[front]
ΤΕΛΟΣ_ΑΝ`,
    },
  ],
};
