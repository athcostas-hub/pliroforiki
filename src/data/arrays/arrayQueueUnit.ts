import type { ArrayCellStatus, ArrayPointer, ArrayVisItem, CodeExample, SimStep, UnitContent } from '../../types/aepp';
import { ANIM_DUMMY_PATH } from './arrayHelpers';

function isSlotOccupiedLinear(slot: number, front: number, rear: number): boolean {
  if (front === 0 || rear === 0) return false;
  return slot >= front && slot <= rear;
}

function isSlotOccupiedCircular(
  slot: number,
  front: number,
  rear: number
): boolean {
  if (front === 0 || rear === 0) return false;
  if (front <= rear) return slot >= front && slot <= rear;
  return slot >= front || slot <= rear;
}

function makeQueueItems(
  slots: Array<number | string | null>,
  front: number,
  rear: number,
  opts?: {
    circular?: boolean;
    highlightSlot?: number;
    highlightStatus?: ArrayCellStatus;
    forceValueAtSlot?: number;
  }
): ArrayVisItem[] {
  const circ = Boolean(opts?.circular);
  return slots.map((val, idx) => {
    const slot = idx + 1;
    const occupied = circ
      ? isSlotOccupiedCircular(slot, front, rear)
      : isSlotOccupiedLinear(slot, front, rear);
    let status: ArrayCellStatus = occupied ? 'active' : 'discarded';
    if (opts?.highlightSlot === slot && opts.highlightStatus) {
      status = opts.highlightStatus;
    } else if (occupied && slot === front) {
      status = 'compare';
    }
    const showVal = occupied || opts?.forceValueAtSlot === slot;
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
  circular?: boolean;
  highlightSlot?: number;
  highlightStatus?: ArrayCellStatus;
  forceValueAtSlot?: number;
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
        circular: opts.circular,
        highlightSlot: opts.highlightSlot,
        highlightStatus: opts.highlightStatus,
        forceValueAtSlot: opts.forceValueAtSlot,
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
      '  front <- 0 ; rear <- 0',
      '  ! 3 εισαγωγές (Enqueue) στο rear',
      '  rear <- rear + 1 ; ΟΥ[rear] <- χ ; front <- 1',
      '  rear <- rear + 1 ; ΟΥ[rear] <- 30',
      '  rear <- rear + 1 ; ΟΥ[rear] <- 45',
      '  ! Εξαγωγή (Dequeue) από το front',
      '  ΑΝ front > 0 ΤΟΤΕ',
      '    εξ <- ΟΥ[front] ; front <- front + 1',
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
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front: 0, rear: 0, χ: x },
          explanation: 'Αρχικοποίηση: front <- 0, rear <- 0. Η ουρά ΟΥ[6] είναι κενή.',
          slots: [...slots],
          front,
          rear,
          statusText: 'Άδεια ουρά (front = 0, rear = 0)',
        }),
      ];

      // Enqueue 1
      rear = 1;
      front = 1;
      slots[0] = x;
      steps.push(
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { front, rear, [`ΟΥ[1]`]: x },
          explanation: `1η εισαγωγή: rear <- 1, ΟΥ[1] <- ${x} και επειδή ήταν άδεια γίνεται front <- 1.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'found',
          statusText: `Enqueue(${x}) → front=1, rear=1`,
        })
      );

      // Enqueue 2
      rear = 2;
      slots[1] = 30;
      steps.push(
        makeQueueStep({
          lineIndex: 7,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[2]': 30 },
          explanation: '2η εισαγωγή: rear <- 2, ΟΥ[2] <- 30 (ο front μένει στο 1).',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'found',
          statusText: 'Enqueue(30) → front=1, rear=2',
        })
      );

      // Enqueue 3
      rear = 3;
      slots[2] = 45;
      steps.push(
        makeQueueStep({
          lineIndex: 8,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[3]': 45 },
          explanation: '3η εισαγωγή: rear <- 3, ΟΥ[3] <- 45.',
          slots: [...slots],
          front,
          rear,
          highlightSlot: 3,
          highlightStatus: 'found',
          statusText: 'Enqueue(45) → front=1, rear=3',
        })
      );

      // Dequeue
      steps.push(
        makeQueueStep({
          lineIndex: 10,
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
      front += 1;
      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          explanation: `Dequeue: εξ <- ${exVal} και front <- ${front}. Το ${exVal} (που μπήκε πρώτο) βγήκε πρώτο (FIFO)!`,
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
          lineIndex: 13,
          stateKind: 'true',
          vars: { εξ: exVal, front, rear },
          outputs: [`${exVal}, ${front}, ${rear}`],
          explanation: `ΓΡΑΨΕ εξ, front, rear: ${exVal}, ${front}, ${rear}.`,
          slots: [...slots],
          front,
          rear,
          statusText: `Τέλος: εξ = ${exVal}, ενεργές θέσεις [${front}..${rear}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-empty-reset',
    title: 'Άδειασμα ουράς (front = rear)',
    summary:
      'Όταν εξάγουμε το τελευταίο στοιχείο (front = rear), επαναφέρουμε front <- 0 και rear <- 0 για να δηλώσουμε άδεια ουρά.',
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
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ εξαγωγές',
      '    ΑΝ front > 0 ΤΟΤΕ',
      '      εξ <- ΟΥ[front]',
      '      ΑΝ front = rear ΤΟΤΕ front <- 0 ; rear <- 0 ΑΛΛΙΩΣ front <- front + 1 ΤΕΛΟΣ_ΑΝ',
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

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front, rear, εξαγωγές: k },
          explanation: 'Αρχική ουρά 3 στοιχείων [10, 20, 30] με front = 1 και rear = 3.',
          slots: [...slots],
          front,
          rear,
          statusText: 'Αρχική ουρά: [10, 20, 30] (front=1, rear=3)',
        }),
      ];

      for (let i = 1; i <= k; i++) {
        const hasItem = front > 0;
        steps.push(
          makeQueueStep({
            lineIndex: 6,
            stateKind: hasItem ? 'true' : 'false',
            vars: { i: i, front, rear },
            explanation: hasItem
              ? `Έλεγχος front > 0 (${front} > 0) → ΑΛΗΘΗΣ.`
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
          if (front === rear) {
            front = 0;
            rear = 0;
          } else {
            front += 1;
          }
          steps.push(
            makeQueueStep({
              lineIndex: 8,
              stateKind: 'true',
              vars: { i: i, εξ: outVal, front, rear },
              outputs: [`Εξαγωγή: ${outVal}`],
              explanation:
                front === 0
                  ? `εξ <- ${outVal}. Επειδή front = rear (= ${oldFront}), μηδενισμός front <- 0, rear <- 0!`
                  : `εξ <- ${outVal} και front <- ${front} (rear = ${rear}).`,
              slots: [...slots],
              front,
              rear,
              highlightSlot: oldFront,
              highlightStatus: 'swap',
              forceValueAtSlot: oldFront,
              statusText:
                front === 0
                  ? `Εξήχθη το τελευταίο (${outVal}) → Άδεια ουρά (0, 0)`
                  : `Εξήχθη ${outVal} → Νέο front = ${front}`,
            })
          );
        } else {
          steps.push(
            makeQueueStep({
              lineIndex: 10,
              stateKind: 'false',
              vars: { i: i, front: 0, rear: 0 },
              outputs: ['Άδεια ουρά (υποχείλιση)!'],
              explanation: 'ΑΛΛΙΩΣ: Εμφάνιση μηνύματος υποχείλισης (δεν γίνεται εξαγωγή).',
              slots: [...slots],
              front,
              rear,
              statusText: 'Υποχείλιση: δεν υπάρχουν στοιχεία στην ουρά',
            })
          );
        }
      }
      return steps;
    },
  },
  {
    id: 'queue-linear-overflow',
    title: 'Φαινόμενη υπερχείλιση γραμμικής',
    summary:
      'Στη γραμμική ουρά, αν rear = Ν ενώ έχουν αδειάσει οι πρώτες θέσεις (front > 1), αποτυγχάνει η εισαγωγή!',
    inputsSpec: [{ name: 'νέο', min: 10, max: 90, step: 10 }],
    presets: [
      { label: 'νέο = 60', values: { νέο: 60 } },
      { label: 'νέο = 80', values: { νέο: 80 } },
      { label: 'νέο = 30', values: { νέο: 30 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Φαινόμενη_Υπερχείλιση',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, νέο',
      'ΑΡΧΗ',
      '  ! Έστω εξήχθησαν τα 10, 20 → front = 3, rear = 5',
      '  ΑΝ rear < 5 ΤΟΤΕ',
      '    rear <- rear + 1 ; ΟΥ[rear] <- νέο',
      '  ΑΛΛΙΩΣ',
      '    ΓΡΑΨΕ \'Ουρά γεμάτη! (Μέχρι rear=5, κενές θέσεις 1..2)\'',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Διάγνωση' },
    buildSteps(values) {
      const nv = Math.trunc(values.νέο ?? 60);
      const slots: Array<number | null> = [10, 20, 35, 45, 55];
      return [
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front: 3, rear: 5, νέο: nv, 'Κενές μπροστά': 2 },
          explanation: 'Οι θέσεις 1, 2 έχουν αδειάσει (front = 3), αλλά το rear έφτασε στο τέλος (rear = 5).',
          slots,
          front: 3,
          rear: 5,
          statusText: 'Θέσεις [1..2] άδειες, αλλά rear = 5 (τέλος πίνακα)',
        }),
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'false',
          vars: { front: 3, rear: 5, Ν: 5 },
          explanation: 'Έλεγχος rear < 5 (5 < 5) → ΨΕΥΔΗΣ!',
          slots,
          front: 3,
          rear: 5,
          highlightSlot: 5,
          highlightStatus: 'compare',
          statusText: 'Έλεγχος rear < 5 → ΨΕΥΔΗΣ',
        }),
        makeQueueStep({
          lineIndex: 8,
          stateKind: 'false',
          vars: { front: 3, rear: 5, νέο: nv },
          outputs: ['Ουρά γεμάτη! (Μέχρι rear=5, κενές θέσεις 1..2)'],
          explanation: `Το ${nv} απορρίπτεται παρότι η ουρά έχει μόνο 3 στοιχεία. Αυτή είναι η φαινόμενη υπερχείλιση — λύνεται με κυκλική ουρά ή ολίσθηση!`,
          slots,
          front: 3,
          rear: 5,
          statusText: `Φαινόμενη υπερχείλιση! Απαιτείται κυκλική ουρά ή ολίσθηση`,
        }),
      ];
    },
  },
  {
    id: 'queue-circular-enqueue',
    title: 'Κυκλική ουρά — Enqueue (MOD)',
    summary:
      'Λύση στη φαινόμενη υπερχείλιση: με rear <- (rear MOD Ν) + 1 ο δείκτης επιστρέφει κυκλικά στη θέση 1!',
    inputsSpec: [{ name: 'τιμή1', min: 50, max: 90, step: 10 }],
    presets: [
      { label: 'τιμή1 = 60', values: { τιμή1: 60 } },
      { label: 'τιμή1 = 80', values: { τιμή1: 80 } },
      { label: 'τιμή1 = 90', values: { τιμή1: 90 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κυκλική_Ουρά_Enqueue',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, νέο, τιμή1',
      'ΑΡΧΗ',
      '  ! Έστω front = 3, rear = 5 (κενές θέσεις 1, 2)',
      '  νέο <- (rear MOD 5) + 1',
      '  ΑΝ νέο <> front ΤΟΤΕ',
      '    rear <- νέο ; ΟΥ[rear] <- τιμή1',
      '  ΤΕΛΟΣ_ΑΝ',
      '  νέο <- (rear MOD 5) + 1',
      '  ΑΝ νέο <> front ΤΟΤΕ',
      '    rear <- νέο ; ΟΥ[rear] <- τιμή1 + 5',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Κυκλική ουρά' },
    buildSteps(values) {
      const t1 = Math.trunc(values.τιμή1 ?? 60);
      const slots: Array<number | null> = [null, null, 35, 45, 55];
      let front = 3;
      let rear = 5;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front, rear, Ν: 5 },
          explanation: 'Αρχική κυκλική ουρά ΟΥ[5] με ενεργά τα [3..5] = [35, 45, 55] και ελεύθερα τα [1, 2].',
          slots: [...slots],
          front,
          rear,
          circular: true,
          statusText: 'Κυκλική ουρά: front=3, rear=5 (κενά [1, 2])',
        }),
      ];

      // 1st wrap enqueue
      const next1 = (rear % 5) + 1;
      steps.push(
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { rear, νέο: next1, front },
          explanation: `νέο <- (5 MOD 5) + 1 = ${next1}. Επειδή ${next1} <> ${front}, υπάρχει χώρος!`,
          slots: [...slots],
          front,
          rear,
          circular: true,
          highlightSlot: next1,
          highlightStatus: 'compare',
          statusText: `Επόμενη κυκλική θέση: (${rear} MOD 5) + 1 = ${next1}`,
        })
      );

      rear = next1;
      slots[rear - 1] = t1;
      steps.push(
        makeQueueStep({
          lineIndex: 7,
          stateKind: 'true',
          vars: { front, rear, [`ΟΥ[${rear}]`]: t1 },
          explanation: `rear <- ${rear} (επιστροφή στην αρχή του πίνακα!) και ΟΥ[1] <- ${t1}.`,
          slots: [...slots],
          front,
          rear,
          circular: true,
          highlightSlot: rear,
          highlightStatus: 'found',
          statusText: `Κυκλική εισαγωγή ΟΥ[1] <- ${t1} (front=3, rear=1)`,
        })
      );

      // 2nd enqueue
      const next2 = (rear % 5) + 1;
      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'true',
          vars: { rear, νέο: next2, front },
          explanation: `νέο <- (1 MOD 5) + 1 = ${next2} <> ${front}. Υπάρχει μία ακόμη θέση!`,
          slots: [...slots],
          front,
          rear,
          circular: true,
          highlightSlot: next2,
          highlightStatus: 'compare',
          statusText: `Επόμενη κυκλική θέση: ${next2} <> front (${front})`,
        })
      );

      rear = next2;
      slots[rear - 1] = t1 + 5;
      steps.push(
        makeQueueStep({
          lineIndex: 11,
          stateKind: 'true',
          vars: { front, rear, [`ΟΥ[${rear}]`]: t1 + 5 },
          explanation: `rear <- 2, ΟΥ[2] <- ${t1 + 5}. Τώρα η κυκλική ουρά είναι γεμάτη (επόμενο νέο = 3 = front)!`,
          slots: [...slots],
          front,
          rear,
          circular: true,
          highlightSlot: rear,
          highlightStatus: 'found',
          statusText: `Γέμισε κυκλικά: [35, 45, 55, ${t1}, ${t1 + 5}] (front=3, rear=2)`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-circular-dequeue',
    title: 'Κυκλική ουρά — Dequeue (MOD)',
    summary:
      'Όταν front = Ν στην κυκλική ουρά, μετά την εξαγωγή το front κάνει κύκλο στο 1 μέσω (front MOD Ν) + 1.',
    inputsSpec: [{ name: 'βήματα', min: 1, max: 3, step: 1 }],
    presets: [
      { label: '2 εξαγωγές (γύρισμα 5->1)', values: { βήματα: 2 } },
      { label: '1 εξαγωγή (front=5)', values: { βήματα: 1 } },
      { label: '3 εξαγωγές (αδειάζει)', values: { βήματα: 3 } },
    ],
    lines: [
      'ΠΡΟΓΡΑΜΜΑ Κυκλική_Ουρά_Dequeue',
      'ΜΕΤΑΒΛΗΤΕΣ',
      '  ΑΚΕΡΑΙΕΣ: ΟΥ[5], front, rear, i, βήματα, εξ',
      'ΑΡΧΗ',
      '  ! Έστω κυκλική ουρά: front = 4, rear = 1 (στοιχεία 4, 5, 1)',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ βήματα',
      '    ΑΝ front > 0 ΤΟΤΕ',
      '      εξ <- ΟΥ[front]',
      '      ΑΝ front = rear ΤΟΤΕ front <- 0 ; rear <- 0 ΑΛΛΙΩΣ front <- (front MOD 5) + 1 ΤΕΛΟΣ_ΑΝ',
      '    ΤΕΛΟΣ_ΑΝ',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Κυκλική ουρά', out: 'Εξαγωγές' },
    buildSteps(values) {
      const k = Math.max(1, Math.min(4, Math.trunc(values.βήματα ?? 2)));
      const slots: Array<number | null> = [80, null, null, 40, 60];
      let front = 4;
      let rear = 1;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front, rear, βήματα: k },
          explanation: 'Αρχική κυκλική ουρά: ενεργά στοιχεία ΟΥ[4]=40, ΟΥ[5]=60, ΟΥ[1]=80 (front=4, rear=1).',
          slots: [...slots],
          front,
          rear,
          circular: true,
          statusText: 'Κυκλική ουρά [40, 60, 80] · front=4, rear=1',
        }),
      ];

      for (let i = 1; i <= k; i++) {
        if (front === 0) break;
        const val = slots[front - 1]!;
        const oldFront = front;
        if (front === rear) {
          front = 0;
          rear = 0;
        } else {
          front = (front % 5) + 1;
        }
        steps.push(
          makeQueueStep({
            lineIndex: 8,
            stateKind: 'true',
            vars: { i: i, εξ: val, front, rear },
            outputs: [`Εξαγωγή: ${val}`],
            explanation:
              front === 0
                ? `εξ <- ${val} (ΟΥ[${oldFront}]). front = rear → Η κυκλική ουρά άδειασε (0, 0).`
                : `εξ <- ${val} (ΟΥ[${oldFront}]). Κυκλική μετακίνηση front <- (${oldFront} MOD 5) + 1 = ${front}.`,
            slots: [...slots],
            front,
            rear,
            circular: true,
            highlightSlot: oldFront,
            highlightStatus: 'swap',
            forceValueAtSlot: oldFront,
            statusText:
              front === 0
                ? `Εξαγωγή ${val} → Άδεια κυκλική ουρά`
                : `Εξαγωγή ${val} → front μετακινήθηκε στο ${front}`,
          })
        );
      }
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
      '  ! Σταθερή αρχή στην 1η θέση (πρώτες rear θέσεις του ΟΥ)',
      '  εξ <- ΟΥ[1]',
      '  ΓΙΑ i ΑΠΟ 1 ΜΕΧΡΙ rear - 1',
      '    ΟΥ[i] <- ΟΥ[i + 1]',
      '  ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  rear <- rear - 1',
      '  ΓΡΑΨΕ εξ, rear',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Δεδομένα', out: 'Μετά την ολίσθηση' },
    buildSteps(values) {
      const first = Math.trunc(values.ΟΥ1 ?? 10);
      const slots: Array<number | null> = [first, 25, 40, 55, 70, null];
      let rear = 5;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'true',
          vars: { εξ: first, rear },
          outputs: [`Εξαγωγή: ${first}`],
          explanation: `εξ <- ΟΥ[1] (= ${first}). Τώρα μετακινούμε τα στοιχεία 2..5 κατά 1 θέση αριστερά.`,
          slots: [...slots],
          front: 1,
          rear,
          highlightSlot: 1,
          highlightStatus: 'swap',
          statusText: `Εξαγωγή πρώτου ΟΥ[1] = ${first}`,
        }),
      ];

      for (let i = 1; i <= rear - 1; i++) {
        slots[i - 1] = slots[i];
        steps.push(
          makeQueueStep({
            lineIndex: 7,
            stateKind: 'neutral',
            vars: { i: i, [`ΟΥ[${i}]`]: slots[i - 1]!, rear },
            explanation: `ΟΥ[${i}] <- ΟΥ[${i + 1}] (= ${slots[i - 1]}).`,
            slots: [...slots],
            front: 1,
            rear,
            highlightSlot: i,
            highlightStatus: 'found',
            statusText: `Ολίσθηση: ΟΥ[${i}] <- ΟΥ[${i + 1}] (${slots[i - 1]})`,
          })
        );
      }

      slots[rear - 1] = null;
      rear -= 1;
      steps.push(
        makeQueueStep({
          lineIndex: 9,
          stateKind: 'true',
          vars: { εξ: first, rear },
          outputs: [`${first}, ${rear}`],
          explanation: `rear <- ${rear}. Έτσι η ουρά παραμένει πάντα στις πρώτες ${rear} θέσεις του ΟΥ χωρίς φαινόμενη υπερχείλιση.`,
          slots: [...slots],
          front: 1,
          rear,
          statusText: `Ολοκληρώθηκε η ολίσθηση! Νέο rear = ${rear}`,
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
      '  ! Έστω ΟΥ[6] με rear = 5',
      '  ΑΝ front > 0 ΤΟΤΕ',
      '    πλ <- rear - front + 1',
      '    ΓΙΑ i ΑΠΟ front ΜΕΧΡΙ rear',
      '      ΓΡΑΨΕ ΟΥ[i]',
      '    ΤΕΛΟΣ_ΕΠΑΝΑΛΗΨΗΣ',
      '  ΤΕΛΟΣ_ΑΝ',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Ουρά', out: 'Στοιχεία' },
    buildSteps(values) {
      const front = Math.max(1, Math.min(3, Math.trunc(values.front ?? 2)));
      const rear = 5;
      const slots: Array<number | null> = [11, 22, 33, 44, 55, null];
      const count = rear - front + 1;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { front, rear, πλ: count },
          explanation: `πλ <- rear - front + 1 = ${rear} - ${front} + 1 = ${count} ενεργά στοιχεία.`,
          slots,
          front,
          rear,
          statusText: `Ενεργά στοιχεία: ${count} (από front=${front} έως rear=${rear})`,
        }),
      ];

      const out: number[] = [];
      for (let i = front; i <= rear; i++) {
        out.push(slots[i - 1]!);
        steps.push(
          makeQueueStep({
            lineIndex: 8,
            stateKind: 'neutral',
            vars: { front, rear, i: i, [`ΟΥ[${i}]`]: slots[i - 1]! },
            outputs: [String(slots[i - 1]!)],
            explanation: `i = ${i}: Εμφάνιση ΟΥ[${i}] = ${slots[i - 1]}.`,
            slots,
            front,
            rear,
            highlightSlot: i,
            highlightStatus: 'found',
            statusText: `Εκτύπωση ΟΥ[${i}] = ${slots[i - 1]}`,
          })
        );
      }

      steps.push(
        makeQueueStep({
          lineIndex: 10,
          stateKind: 'true',
          vars: { πλ: count },
          outputs: [`Σειρά FIFO: ${out.join(', ')}`],
          explanation: `Εμφανίστηκαν τα ${count} στοιχεία με σειρά αναμονής: [${out.join(', ')}].`,
          slots,
          front,
          rear,
          statusText: `Σειρά εξυπηρέτησης: [${out.join(', ')}]`,
        })
      );
      return steps;
    },
  },
  {
    id: 'queue-service-sim',
    title: 'Προσομοίωση εξυπηρέτησης πελατών',
    summary:
      'Αριθμοί προτεραιότητας 101..104 μπαίνουν σε ουρά: κάθε εξυπηρέτηση προχωρά το front, ενώ νέοι πελάτες μπαίνουν στο rear.',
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
      '  εξυπ <- ΟΥ[front] ; front <- front + 1  ! Εξυπ. #101',
      '  rear <- rear + 1 ; ΟΥ[rear] <- νέος_αρ ! Άφιξη νέου',
      '  εξυπ <- ΟΥ[front] ; front <- front + 1  ! Εξυπ. #102',
      '  rear <- rear + 1 ; ΟΥ[rear] <- νέος_αρ + 1',
      '  ΓΡΑΨΕ \'Τρέχων επόμενος:\', ΟΥ[front]',
      'ΤΕΛΟΣ_ΠΡΟΓΡΑΜΜΑΤΟΣ',
    ],
    labels: { kind: 'array-animation', input: 'Πελάτες', out: 'Εξυπηρέτηση' },
    buildSteps(values) {
      const nAr = Math.trunc(values.νέος_αρ ?? 105);
      const slots: Array<number | null> = [101, 102, 103, null, null, null];
      let front = 1;
      let rear = 3;

      const steps: SimStep[] = [
        makeQueueStep({
          lineIndex: 4,
          stateKind: 'neutral',
          vars: { front, rear, νέος_αρ: nAr },
          explanation: 'Στην ουρά αναμονής βρίσκονται οι πελάτες #101, #102, #103 (front=1, rear=3).',
          slots: [...slots],
          front,
          rear,
          statusText: 'Αναμονή πελατών: [#101, #102, #103]',
        }),
      ];

      // Serve 101
      const s1 = slots[front - 1]!;
      front = 2;
      steps.push(
        makeQueueStep({
          lineIndex: 5,
          stateKind: 'true',
          vars: { εξυπ: s1, front, rear },
          outputs: [`Εξυπηρετήθηκε #${s1}`],
          explanation: `Εξυπηρετείται ο #101 από το front (1) και ο δείκτης προχωρά στο front = 2 (#102).`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 1,
          highlightStatus: 'swap',
          forceValueAtSlot: 1,
          statusText: `Εξυπηρέτηση #101 · Επόμενος στο ταμείο: #102`,
        })
      );

      // Enqueue new customer
      rear = 4;
      slots[3] = nAr;
      steps.push(
        makeQueueStep({
          lineIndex: 6,
          stateKind: 'true',
          vars: { front, rear, νέος_αρ: nAr },
          explanation: `Νέα άφιξη #${nAr}: rear <- 4, ΟΥ[4] <- ${nAr}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 4,
          highlightStatus: 'found',
          statusText: `Άφιξη πελάτη #${nAr} στο πίσω μέρος (rear=4)`,
        })
      );

      // Serve 102
      const s2 = slots[front - 1]!;
      front = 3;
      steps.push(
        makeQueueStep({
          lineIndex: 7,
          stateKind: 'true',
          vars: { εξυπ: s2, front, rear },
          outputs: [`Εξυπηρετήθηκε #${s2}`],
          explanation: `Εξυπηρετείται ο #102 και το front μετακινείται στη θέση 3 (#103).`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 2,
          highlightStatus: 'swap',
          forceValueAtSlot: 2,
          statusText: `Εξυπηρέτηση #102 · Επόμενος: #103`,
        })
      );

      // Enqueue second new customer
      rear = 5;
      slots[4] = nAr + 1;
      steps.push(
        makeQueueStep({
          lineIndex: 8,
          stateKind: 'true',
          vars: { front, rear, 'ΟΥ[5]': nAr + 1 },
          explanation: `Άφιξη πελάτη #${nAr + 1} στη θέση rear = 5.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: 5,
          highlightStatus: 'found',
          statusText: `Άφιξη πελάτη #${nAr + 1} (rear=5)`,
        })
      );

      steps.push(
        makeQueueStep({
          lineIndex: 9,
          stateKind: 'true',
          vars: { front, rear, 'Επόμενος': slots[front - 1]! },
          outputs: [`Τρέχων επόμενος: ${slots[front - 1]}`],
          explanation: `Ενεργοί στην ουρά: [#103, #${nAr}, #${nAr + 1}]. Επόμενος προς εξυπηρέτηση: #${slots[front - 1]}.`,
          slots: [...slots],
          front,
          rear,
          highlightSlot: front,
          highlightStatus: 'compare',
          statusText: `Στην ουρά: [103, ${nAr}, ${nAr + 1}] · Επόμενος: #${slots[front - 1]}`,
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
    'Υλοποίηση ουράς σε πίνακα ΟΥ[Ν] με δείκτες front (εμπρός) και rear (πίσω): εισαγωγή (Enqueue), εξαγωγή (Dequeue), άδειασμα, φαινόμενη υπερχείλιση και κυκλική ουρά με MOD.',
  syntaxTitle: '1. Βασικές Λειτουργίες Γραμμικής Ουράς ΟΥ[Ν] (FIFO)',
  syntaxCode: `! Αρχικοποίηση: front <- 0 ; rear <- 0
! Εισαγωγή (Enqueue):
ΑΝ rear < Ν ΤΟΤΕ
  rear <- rear + 1
  ΟΥ[rear] <- στοιχείο
  ΑΝ front = 0 ΤΟΤΕ front <- 1 ΤΕΛΟΣ_ΑΝ
ΑΛΛΙΩΣ
  ΓΡΑΨΕ 'Η ουρά είναι γεμάτη'
ΤΕΛΟΣ_ΑΝ

! Εξαγωγή (Dequeue):
ΑΝ front > 0 ΤΟΤΕ
  στοιχείο <- ΟΥ[front]
  ΑΝ front = rear ΤΟΤΕ
    front <- 0 ; rear <- 0
  ΑΛΛΙΩΣ
    front <- front + 1
  ΤΕΛΟΣ_ΑΝ
ΑΛΛΙΩΣ
  ΓΡΑΨΕ 'Η ουρά είναι άδεια'
ΤΕΛΟΣ_ΑΝ`,
  syntaxDescription:
    'Η Ουρά ακολουθεί την αρχή FIFO (First-In, First-Out): το πρώτο στοιχείο που μπαίνει από το πίσω άκρο (rear) είναι το πρώτο που βγαίνει από το μπροστινό άκρο (front). Όταν εξαχθεί το μοναδικό στοιχείο (front = rear), μηδενίζουμε και τους δύο δείκτες (front <- 0, rear <- 0).',
  secondaryTheory: {
    title: '2. Σύγκριση Γραμμικής, Ολίσθησης & Κυκλικής Ουράς ΟΥ[Ν]',
    headers: ['Τύπος / Κατάσταση', 'Συνθήκη / Τύπος στη ΓΛΩΣΣΑ', 'Σημείωση Πανελλαδικών'],
    rows: [
      { cells: ['Άδεια ουρά', 'front = 0 (και rear = 0)', 'Καμία εξαγωγή (υποχείλιση)'], monoColumns: [1] },
      { cells: ['Εισαγωγή πρώτου στοιχείου', 'ΑΝ front = 0 ΤΟΤΕ front <- 1', 'Μετακινεί το front από 0 στο 1'], monoColumns: [1] },
      { cells: ['Εξαγωγή τελευταίου στοιχείου', 'ΑΝ front = rear ΤΟΤΕ front <- 0 ; rear <- 0', 'Η ουρά αδειάζει ξανά'], monoColumns: [1] },
      { cells: ['Φαινόμενη υπερχείλιση', 'rear = Ν ΚΑΙ front > 1', 'Κενές θέσεις μπροστά αλλά rear = Ν'], monoColumns: [1] },
      { cells: ['Κυκλική ουρά (επόμενη θέση)', '(δείκτης MOD Ν) + 1', 'Επαναχρησιμοποιεί τις θέσεις 1..front-1'], monoColumns: [1] },
      { cells: ['Σύμβαση σχολικού βιβλίου', '(front <= rear) ΚΑΙ (front <> 0)', 'Χρονική πολυπλοκότητα O(1) (ολίσθηση O(n))'], monoColumns: [1] },
    ],
  },
  examples: QUEUE_EXAMPLES,
  traps: [
    {
      title: 'Παγίδα 1: Ξεχασμένος μηδενισμός (front <- 0, rear <- 0) όταν front = rear',
      description:
        'Αν εξαχθεί το τελευταίο στοιχείο (front = rear) και αυξήσουμε απλώς front <- front + 1, τότε γίνεται front > rear και ο πίνακας φαίνεται ακόμα μη-κενός!',
      badCode: `εξ <- ΟΥ[front]\nfront <- front + 1 ! Αν front=rear γίνεται front > rear!`,
      goodCode: `εξ <- ΟΥ[front]\nΑΝ front = rear ΤΟΤΕ front <- 0 ; rear <- 0 ΑΛΛΙΩΣ front <- front + 1 ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 2: Το front μένει 0 κατά την 1η εισαγωγή',
      description:
        'Ξεκινώντας με front <- 0 και rear <- 0, όταν μπει το 1ο στοιχείο στο ΟΥ[1] ΠΡΕΠΕΙ να τεθεί και front <- 1.',
      badCode: `rear <- rear + 1\nΟΥ[rear] <- χ ! Ξεχάστηκε το front <- 1`,
      goodCode: `rear <- rear + 1\nΟΥ[rear] <- χ\nΑΝ front = 0 ΤΟΤΕ front <- 1 ΤΕΛΟΣ_ΑΝ`,
    },
    {
      title: 'Παγίδα 3: Λάθος τύπος κυκλικής αύξησης για πίνακες 1..Ν',
      description:
        'Επειδή στη ΓΛΩΣΣΑ οι δείκτες ξεκινούν από το 1 (και όχι από το 0), η κυκλική μετακίνηση είναι (δείκτης MOD Ν) + 1, ΟΧΙ (δείκτης + 1) MOD Ν (που δίνει 0!).',
      badCode: `rear <- (rear + 1) MOD Ν ! Δίνει 0 όταν rear = Ν - 1!`,
      goodCode: `rear <- (rear MOD Ν) + 1 ! Δίνει 1..Ν`,
    },
    {
      title: 'Παγίδα 4: Σύγχυση άκρων FIFO (front/rear) με LIFO (top)',
      description:
        'Στην ουρά ΠΟΤΕ δεν εξάγουμε από το rear: το enqueue αυξάνει το rear, ενώ το dequeue διαβάζει από το front και αυξάνει το front.',
      badCode: `! Λάθος εξαγωγή (αυτό είναι Στοίβα!):\nεξ <- ΟΥ[rear] ; rear <- rear - 1`,
      goodCode: `! Σωστή FIFO εξαγωγή:\nεξ <- ΟΥ[front]`,
    },
    {
      title: 'Παγίδα 5: Παγίδα σχολικού βιβλίου — Έλεγχος ΑΝ front <= rear χωρίς front <> 0',
      description:
        'Στη σύμβαση του σχολικού βιβλίου (front=rear=0 για άδεια), αν γράψουμε μόνο ΑΝ front <= rear ΤΟΤΕ, για 0 <= 0 είναι ΑΛΗΘΗΣ και προσπαθεί να διαβάσει ΟΥ[0]!',
      badCode: `ΑΝ front <= rear ΤΟΤΕ\n  εξ <- ΟΥ[front]  ! Όταν 0<=0 διαβάζει ΟΥ[0]!`,
      goodCode: `ΑΝ (front <= rear) ΚΑΙ (front <> 0) ΤΟΤΕ\n  εξ <- ΟΥ[front]\n  ...`,
    },
  ],
};
