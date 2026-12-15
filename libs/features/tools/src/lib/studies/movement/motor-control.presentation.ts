import type {
  MotionFrame,
  MotionModel,
  MotionStudyModel,
  StudyComparison,
  StudyValues,
  TimelineModel,
} from '../study-model';
import type { StudyTranslate } from '../study-translate';
import {
  type MotorControlParameters,
  type MotorControlSample,
  motorControlSamples,
  type MotorControlState,
  type MotorControlStep,
} from './motor-control.simulation';
import { decimal, type MotionDrawingParts } from './presentation';

interface MotorControlFrame {
  readonly example: MotorControlParameters;
  readonly seconds: number;
  readonly state: MotorControlState;
  readonly calculation: MotorControlStep;
  readonly left: number;
  readonly right: number;
}

interface MotorControlRun {
  readonly example: MotorControlParameters;
  readonly seconds: readonly number[];
  readonly calculations: readonly MotorControlStep[];
  readonly highest: number;
  readonly states: readonly MotorControlState[];
  readonly weak: readonly MotorControlState[];
  readonly left: number;
  readonly right: number;
  readonly samples: readonly MotorControlSample[];
  readonly transition: number;
}

function frameWorkedStep(
  t: StudyTranslate,
  { seconds, example, state, calculation }: MotorControlFrame,
): MotionFrame['worked'] {
  return {
    title: t('studyAifg.motor-control.model.frame.worked.title', {
      seconds: decimal(seconds),
      nextSeconds: decimal(seconds + example.timeStep),
    }),
    lines: [
      t('studyAifg.motor-control.model.frame.worked.steps.askZeroVelocity', {
        velocity: decimal(state.velocity),
        responseTime: decimal(example.responseTime),
        rawRequest: decimal(calculation.rawRequest),
      }),
      t('studyAifg.motor-control.model.frame.worked.steps.engineMatchVelocityClipsRequest', {
        steeringLimit: decimal(example.steeringLimit),
        requested: decimal(calculation.requested),
      }),
      t('studyAifg.motor-control.model.frame.worked.steps.localMotorAppliesMax', {
        motorBrake: decimal(example.motorBrake),
        requested: decimal(calculation.requested),
        applied: decimal(calculation.applied),
      }),
      t('studyAifg.motor-control.model.frame.worked.steps.brakeWithoutReversingMax', {
        velocity: decimal(state.velocity),
        applied: decimal(calculation.applied),
        timeStep: decimal(example.timeStep),
        nextVelocity: decimal(calculation.next.velocity),
      }),
      t('studyAifg.motor-control.model.frame.worked.steps.moveUpdatedVelocity', {
        position: decimal(state.position),
        nextVelocity: decimal(calculation.next.velocity),
        timeStep: decimal(example.timeStep),
        nextPosition: decimal(calculation.next.position),
      }),
    ],
    note: t('studyAifg.motor-control.model.frame.worked.note'),
  };
}

function frameValues({ state, calculation, example, seconds }: MotorControlFrame): StudyValues {
  return {
    position: decimal(state.position),
    speed: decimal(state.velocity),
    requested: decimal(calculation.requested),
    applied: decimal(calculation.applied),
    remaining: decimal(example.stopLine - state.position),
    elapsed: decimal(seconds),
    duration: decimal(example.steps * example.timeStep),
    initialSpeed: String(example.initialSpeed),
    steeringLimit: String(example.steeringLimit),
    motorBrake: String(example.motorBrake),
    weakBrake: String(example.weakBrake),
    responseTime: String(example.responseTime),
    timeStep: String(example.timeStep),
    stopLine: String(example.stopLine),
  };
}

function frameDrawing(
  t: StudyTranslate,
  { state, calculation, example, left, right }: MotorControlFrame,
): MotionDrawingParts {
  return {
    bodies: [
      {
        id: 'rail-cart',
        x: state.position,
        y: 0,
        heading: 0,
        label: t('studyAifg.motor-control.model.frame.bodies.labels.cart'),
      },
    ],
    vectors: [
      { x: state.position, y: -3, dx: calculation.requested, dy: 0, tone: 'desired' },
      { x: state.position, y: 3, dx: calculation.applied, dy: 0, tone: 'actual' },
    ],
    marks: [
      {
        x: example.stopLine,
        y: 0,
        shape: 'cross',
        label: t('studyAifg.motor-control.model.frame.marks.labels.safetyLine'),
      },
    ],
    links: [
      { from: { x: left, y: 0 }, to: { x: right, y: 0 } },
      {
        from: { x: example.stopLine, y: -5 },
        to: { x: example.stopLine, y: 5 },
        tone: 'target',
      },
    ],
  };
}

function frameOf(
  t: StudyTranslate,
  run: MotorControlRun,
  { state, calculation }: MotorControlSample,
  step: number,
): MotionFrame {
  const { example, left, right } = run;
  const seconds = step * example.timeStep;
  const limited = Math.abs(calculation.requested) > example.motorBrake;
  const frame: MotorControlFrame = { example, seconds, state, calculation, left, right };

  return {
    seconds,
    ...frameDrawing(t, frame),
    values: frameValues(frame),
    note:
      state.position > example.stopLine
        ? t('studyAifg.motor-control.model.frame.notes.cartHasCrossedSafety')
        : limited
          ? t('studyAifg.motor-control.model.frame.notes.steeringRequestExceedsBrake')
          : state.velocity > 0.01
            ? t('studyAifg.motor-control.model.frame.notes.requestedBrakingNowFits')
            : t('studyAifg.motor-control.model.frame.notes.speedBelowDisplayedPrecision'),
    worked: frameWorkedStep(t, frame),
  };
}

const positionFinding = (
  states: readonly MotorControlState[],
  brake: number,
  example: MotorControlParameters,
  t: StudyTranslate,
) => {
  const last = states[states.length - 1];
  const clearance = example.stopLine - last.position;
  const crossing = states.findIndex(({ position }) => position > example.stopLine);
  return t('studyAifg.motor-control.model.positionFinding.descriptions.brakeCapacityCartEnds', {
    brake: decimal(brake),
    lastPosition: decimal(last.position),
    absClearance: decimal(Math.abs(clearance)),
    clearanceBeforeBeyond:
      clearance >= 0
        ? t('studyAifg.motor-control.model.positionFinding.descriptions.before')
        : t('studyAifg.motor-control.model.positionFinding.descriptions.beyond'),
    crossingStatus:
      crossing < 0
        ? t('studyAifg.motor-control.model.positionFinding.descriptions.neverCrossesLineRun')
        : t('studyAifg.motor-control.model.positionFinding.descriptions.firstCrosses', {
            crossingSeconds: decimal(crossing * example.timeStep),
          }),
  });
};

function comparisonTimeline(
  t: StudyTranslate,
  { seconds, highest, example, states, weak }: MotorControlRun,
): TimelineModel {
  return {
    title: t('studyAifg.motor-control.model.comparison.timeline.title'),
    xLabel: t('studyAifg.motor-control.model.comparison.timeline.xLabel'),
    yLabel: t('studyAifg.motor-control.model.comparison.timeline.yLabel'),
    seconds,
    yRange: [0, Math.ceil(highest) + 1],
    reference: example.stopLine,
    series: [
      {
        id: 'normal',
        label: t('studyAifg.motor-control.model.comparison.timeline.series.labels.brakeCapacity', {
          motorBrake: decimal(example.motorBrake),
        }),
        tone: 'actual',
        values: states.map(({ position }) => position),
      },
      {
        id: 'weak',
        label: t('studyAifg.motor-control.model.comparison.timeline.series.labels.brakeCapacity2', {
          weakBrake: decimal(example.weakBrake),
        }),
        tone: 'desired',
        values: weak.map(({ position }) => position),
      },
    ],
  };
}

function comparisonOf(t: StudyTranslate, run: MotorControlRun): StudyComparison {
  const { example, states, weak } = run;

  return {
    title: t('studyAifg.motor-control.model.comparison.title'),
    intro: t('studyAifg.motor-control.model.comparison.intro', {
      motorBrake: decimal(example.motorBrake),
      weakBrake: decimal(example.weakBrake),
    }),
    timeline: comparisonTimeline(t, run),
    findings: [
      positionFinding(states, example.motorBrake, example, t),
      positionFinding(weak, example.weakBrake, example, t),
      t('studyAifg.motor-control.model.comparison.findings.motorCanLimitRequest'),
    ],
    note:
      example.motorBrake === example.weakBrake
        ? t('studyAifg.motor-control.model.comparison.notes.capacitiesEqualSoThese')
        : t('studyAifg.motor-control.model.comparison.notes.safetyLineHasNo'),
  };
}

function timelineOf(
  t: StudyTranslate,
  { seconds, example, calculations }: MotorControlRun,
): TimelineModel {
  return {
    title: t('studyAifg.motor-control.model.timeline.title'),
    xLabel: t('studyAifg.motor-control.model.timeline.xLabel'),
    yLabel: t('studyAifg.motor-control.model.timeline.yLabel'),
    seconds,
    yRange: [
      Math.min(-example.steeringLimit, ...calculations.map(({ requested }) => requested)),
      0,
    ],
    reference: 0,
    series: [
      {
        id: 'requested',
        label: t('studyAifg.motor-control.model.timeline.series.labels.steeringRequest'),
        tone: 'desired',
        values: calculations.map(({ requested }) => requested),
      },
      {
        id: 'applied',
        label: t('studyAifg.motor-control.model.timeline.series.labels.appliedBraking'),
        tone: 'actual',
        values: calculations.map(({ applied }) => applied),
      },
    ],
  };
}

function motionOf(t: StudyTranslate, run: MotorControlRun): MotionModel {
  const { left, right, samples } = run;
  return {
    bounds: { minX: left - 1, maxX: right + 1, minY: -8, maxY: 8 },
    frames: samples.map((sample, step) => frameOf(t, run, sample, step)),
    trail: true,
  };
}

function momentsOf(
  t: StudyTranslate,
  { transition, example }: MotorControlRun,
): MotionStudyModel['moments'] {
  return [
    { label: t('studyAifg.motor-control.model.moments.labels.brakeCommand'), step: 0 },
    {
      label: t('studyAifg.motor-control.model.moments.labels.brakingUnderCap'),
      step: Math.floor(transition / 2),
    },
    { label: t('studyAifg.motor-control.model.moments.labels.requestFitsMotor'), step: transition },
    { label: t('studyAifg.motor-control.model.moments.labels.endRun'), step: example.steps },
  ];
}

function legendOf(t: StudyTranslate): MotionStudyModel['legend'] {
  return [
    { tone: 'subject', label: t('studyAifg.motor-control.model.legend.labels.railCart') },
    { tone: 'target', label: t('studyAifg.motor-control.model.legend.labels.safetyLine') },
    {
      tone: 'desired',
      label: t('studyAifg.motor-control.model.legend.labels.steeringAccelerationRequest'),
    },
    {
      tone: 'actual',
      label: t('studyAifg.motor-control.model.legend.labels.accelerationMotorApplies'),
    },
  ];
}

function inputsOf(t: StudyTranslate): MotionStudyModel['inputs'] {
  return [
    {
      name: 'motorBrake',
      label: t('studyAifg.motor-control.model.inputs.labels.motorBrakeCapacity'),
      unit: t('studyAifg.motor-control.model.inputs.units.acceleration'),
      min: 1,
      max: 6,
      step: 0.5,
    },
    {
      name: 'initialSpeed',
      label: t('studyAifg.motor-control.model.inputs.labels.initialSpeed'),
      unit: t('studyAifg.motor-control.model.inputs.units.speed'),
      min: 2,
      max: 10,
      step: 1,
    },
  ];
}

export function presentStudy(example: MotorControlParameters, t: StudyTranslate): MotionStudyModel {
  const samples = motorControlSamples(example);
  const states = samples.map(({ state }) => state);
  const weakSamples = motorControlSamples(example, example.weakBrake);
  const weak = weakSamples.map(({ state }) => state);
  const seconds = states.map((_state, step) => step * example.timeStep);
  const calculations = samples.map(({ calculation }) => calculation);
  const left =
    Math.min(0, ...states.map((state, step) => state.position + calculations[step].requested)) - 2;
  const right = Math.max(example.stopLine, ...states.map(({ position }) => position)) + 2;
  const feasible = calculations.findIndex(
    ({ requested }) => Math.abs(requested) <= example.motorBrake,
  );
  const transition = feasible < 0 ? example.steps : feasible;
  const highest = Math.max(
    example.stopLine,
    ...states.map(({ position }) => position),
    ...weak.map(({ position }) => position),
  );
  const run: MotorControlRun = {
    example,
    seconds,
    calculations,
    highest,
    states,
    weak,
    left,
    right,
    samples,
    transition,
  };

  return {
    family: 'motion',
    motion: motionOf(t, run),
    timeline: timelineOf(t, run),
    initialStep: 0,
    moments: momentsOf(t, run),
    legend: legendOf(t),
    caption: t('studyAifg.motor-control.model.overview.caption'),
    comparison: comparisonOf(t, run),
    inputs: inputsOf(t),
  };
}
