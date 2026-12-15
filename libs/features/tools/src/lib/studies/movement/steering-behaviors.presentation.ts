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
  boundsOfPoints,
  decimal,
  type MotionDrawingParts,
  motionPoints,
  zonePoints,
} from './presentation';
import {
  behaviourExperiment,
  type BehaviourParameters,
  type BehaviourStep,
} from './steering-behaviors.simulation';

interface BehaviourFrame {
  readonly experiment: BehaviourRun;
  readonly step: BehaviourStep;
  readonly seconds: number;
}

interface BehaviourRun {
  readonly example: BehaviourParameters;
  readonly run: readonly BehaviourStep[];
  readonly comparison: readonly BehaviourStep[];
  readonly seconds: readonly number[];
  readonly inputValues: StudyValues;
  readonly lane: number;
  readonly braking: number;
  readonly cruise: number;
  readonly comparisonEnabled: number;
  readonly overshoot: number;
  readonly comparisonOvershoot: number;
  readonly chosen: string;
  readonly alternative: string;
}

const member = (arrivalEnabled: number, t: StudyTranslate) =>
  arrivalEnabled === 1
    ? t('studyAifg.steering-behaviors.model.member.descriptions.arrive')
    : t('studyAifg.steering-behaviors.model.member.descriptions.seek');

function frameWorkedStep(
  t: StudyTranslate,
  { step, seconds, experiment }: BehaviourFrame,
): MotionFrame['worked'] {
  const { example, chosen } = experiment;
  const { state } = step;
  const gap = Math.abs(example.target - state.position.x);
  const stop = example.targetRadius / 2;

  return {
    title: t('studyAifg.steering-behaviors.model.frames.worked.title', {
      seconds: decimal(seconds),
    }),
    lines: [
      t('studyAifg.steering-behaviors.model.frames.worked.steps.readXVelocityDepot', {
        position: decimal(state.position.x),
        velocity: decimal(state.velocity.x),
        target: decimal(example.target),
        gap: decimal(gap),
      }),
      t('studyAifg.steering-behaviors.model.frames.worked.steps.seekSign', {
        target: decimal(example.target),
        position: decimal(state.position.x),
        maxAcceleration: decimal(example.maxAcceleration),
        seekRequest: decimal(step.seekRequest.x),
      }),
      gap <= stop
        ? t('studyAifg.steering-behaviors.model.frames.worked.steps.insideHalfTargetRadius', {
            stop: decimal(stop),
          })
        : gap >= example.slowRadius
          ? t('studyAifg.steering-behaviors.model.frames.worked.steps.outsideSlowingRadiusArrive', {
              desiredVelocity: decimal(step.desiredVelocity),
            })
          : t('studyAifg.steering-behaviors.model.frames.worked.steps.arriveDesiredVelocitySign', {
              target: decimal(example.target),
              position: decimal(state.position.x),
              maxSpeed: decimal(example.maxSpeed),
              gap: decimal(gap),
              stop: decimal(stop),
              slowRadius: decimal(example.slowRadius),
              desiredVelocity: decimal(step.desiredVelocity),
            }),
      t('studyAifg.steering-behaviors.model.frames.worked.steps.arriveClamp', {
        desiredVelocity: decimal(step.desiredVelocity),
        velocity: decimal(state.velocity.x),
        responseTime: decimal(example.responseTime),
        maxAcceleration: decimal(example.maxAcceleration),
        arriveRequest: decimal(step.arriveRequest.x),
      }),
      t('studyAifg.steering-behaviors.model.frames.worked.steps.selectAccelerationDoNot', {
        chosen,
        acceleration: decimal(step.acceleration.x),
      }),
      t('studyAifg.steering-behaviors.model.frames.worked.steps.newVelocityClamp', {
        velocity: decimal(state.velocity.x),
        acceleration: decimal(step.acceleration.x),
        timeStep: decimal(example.timeStep),
        maxSpeed: decimal(example.maxSpeed),
        nextVelocity: decimal(step.next.velocity.x),
      }),
      t('studyAifg.steering-behaviors.model.frames.worked.steps.newX', {
        position: decimal(state.position.x),
        nextVelocity: decimal(step.next.velocity.x),
        timeStep: decimal(example.timeStep),
        nextPosition: decimal(step.next.position.x),
      }),
    ],
    note: t('studyAifg.steering-behaviors.model.frames.worked.note'),
  };
}

function frameValues({ step, seconds, experiment }: BehaviourFrame): StudyValues {
  const { example, chosen, alternative } = experiment;
  const { state } = step;
  const gap = Math.abs(example.target - state.position.x);
  const { inputValues, overshoot, comparisonOvershoot } = experiment;

  return {
    ...inputValues,
    seconds: decimal(seconds),
    duration: decimal(example.steps * example.timeStep),
    position: decimal(state.position.x),
    velocity: decimal(state.velocity.x),
    gap: decimal(gap),
    desiredVelocity: decimal(step.desiredVelocity),
    seekAcceleration: decimal(step.seekRequest.x),
    arriveAcceleration: decimal(step.arriveRequest.x),
    acceleration: decimal(step.acceleration.x),
    member: chosen,
    comparisonMember: alternative,
    overshoot: decimal(overshoot),
    comparisonOvershoot: decimal(comparisonOvershoot),
  };
}

function frameDrawing(t: StudyTranslate, { step, experiment }: BehaviourFrame): MotionDrawingParts {
  const { example, lane } = experiment;
  const { state } = step;
  return {
    bodies: [
      {
        id: 'mara',
        ...state.position,
        heading: state.velocity.x < 0 ? Math.PI : 0,
        label: t('studyAifg.steering-behaviors.model.frames.bodies.labels.mara'),
      },
    ],
    vectors: [
      { x: state.position.x, y: -lane, dx: step.seekRequest.x, dy: 0, tone: 'other' },
      { x: state.position.x, y: lane, dx: step.arriveRequest.x, dy: 0, tone: 'desired' },
      { ...state.position, dx: step.acceleration.x, dy: 0, tone: 'actual' },
    ],
    marks: [
      {
        x: example.target,
        y: 0,
        shape: 'cross',
        label: t('studyAifg.steering-behaviors.model.frames.marks.labels.depot'),
      },
    ],
    zones: [{ x: example.target, y: 0, radius: example.slowRadius }],
  };
}

function frameOf(t: StudyTranslate, experiment: BehaviourRun, index: number): MotionFrame {
  const { example, seconds, chosen, run } = experiment;
  const step = run[index];
  const { state } = step;
  const note =
    state.position.x > example.target
      ? t('studyAifg.steering-behaviors.model.frames.notes.maraPastDepotRequest')
      : step.acceleration.x * state.velocity.x < 0
        ? t('studyAifg.steering-behaviors.model.frames.notes.requestsBrakingMaraStill', {
            chosen,
            velocityLeftRight:
              state.velocity.x < 0
                ? t('studyAifg.steering-behaviors.model.frames.notes.left')
                : t('studyAifg.steering-behaviors.model.frames.notes.right'),
          })
        : step.acceleration.x === 0 && state.velocity.x !== 0
          ? t('studyAifg.steering-behaviors.model.frames.notes.zeroSelectedAccelerationPreserves')
          : t('studyAifg.steering-behaviors.model.frames.notes.suppliesUpdateOtherRequest', {
              chosen,
            });

  const frame: BehaviourFrame = { experiment, step, seconds: seconds[index] };

  return {
    seconds: frame.seconds,
    ...frameDrawing(t, frame),
    values: frameValues(frame),
    note,
    worked: frameWorkedStep(t, frame),
  };
}

function comparisonTimeline(
  t: StudyTranslate,
  { example, run, comparison, seconds, chosen, alternative }: BehaviourRun,
): TimelineModel {
  return {
    title: t('studyAifg.steering-behaviors.model.comparison.timeline.title'),
    xLabel: t('studyAifg.steering-behaviors.model.comparison.timeline.xLabel'),
    yLabel: t('studyAifg.steering-behaviors.model.comparison.timeline.yLabel'),
    seconds,
    reference: example.target,
    series: [
      {
        id: 'selected',
        label: chosen,
        tone: 'actual',
        values: run.map(({ state }) => state.position.x),
      },
      {
        id: 'other-member',
        label: alternative,
        tone: 'desired',
        values: comparison.map(({ state }) => state.position.x),
      },
    ],
  };
}

function comparisonOf(t: StudyTranslate, experiment: BehaviourRun): StudyComparison {
  const { example, chosen, alternative, comparisonEnabled, overshoot, comparisonOvershoot } =
    experiment;

  return {
    title: t('studyAifg.steering-behaviors.model.comparison.title'),
    intro: t('studyAifg.steering-behaviors.model.comparison.intro', {
      arrivalEnabled: example.arrivalEnabled,
      chosen,
      comparisonEnabled,
      alternative,
    }),
    timeline: comparisonTimeline(t, experiment),
    findings: [
      t('studyAifg.steering-behaviors.model.comparison.findings.hasRecordedOvershootSampled', {
        chosen,
        overshoot: decimal(overshoot),
        alternative,
        comparisonOvershoot: decimal(comparisonOvershoot),
      }),
      t('studyAifg.steering-behaviors.model.comparison.findings.seekKeepsAskingAcceleration'),
    ],
    note: t('studyAifg.steering-behaviors.model.comparison.note'),
  };
}

function timelineOf(
  t: StudyTranslate,
  seconds: readonly number[],
  run: readonly BehaviourStep[],
  chosen: string,
): TimelineModel {
  return {
    title: t('studyAifg.steering-behaviors.model.timeline.title'),
    xLabel: t('studyAifg.steering-behaviors.model.timeline.xLabel'),
    yLabel: t('studyAifg.steering-behaviors.model.timeline.yLabel'),
    seconds,
    reference: 0,
    series: [
      {
        id: 'seek',
        label: t('studyAifg.steering-behaviors.model.timeline.series.labels.seekRequest'),
        tone: 'other',
        values: run.map(({ seekRequest }) => seekRequest.x),
      },
      {
        id: 'arrive',
        label: t('studyAifg.steering-behaviors.model.timeline.series.labels.arriveRequest'),
        tone: 'desired',
        values: run.map(({ arriveRequest }) => arriveRequest.x),
      },
      {
        id: 'selected',
        label: t('studyAifg.steering-behaviors.model.timeline.series.labels.selectedChosen', {
          chosen,
        }),
        tone: 'actual',
        values: run.map(({ acceleration }) => acceleration.x),
      },
    ],
  };
}

function motionOf(frames: readonly MotionFrame[], example: BehaviourParameters): MotionModel {
  // The request arrows start in separate lanes above and below the body.
  const points = [
    ...motionPoints(frames),
    ...zonePoints(frames),
    ...frames.flatMap((frame) => frame.vectors ?? []),
  ];
  const width = Math.max(...points.map(({ x }) => x)) - Math.min(...points.map(({ x }) => x));
  const padding = Math.max(example.radius * 2, width / 10);
  return { frames, trail: true, bounds: boundsOfPoints(points, padding) };
}

function momentsOf(
  t: StudyTranslate,
  cruise: number,
  example: BehaviourParameters,
  braking: number,
): MotionStudyModel['moments'] {
  return [
    { label: t('studyAifg.steering-behaviors.model.moments.labels.firstRequest'), step: 0 },
    {
      label: t('studyAifg.steering-behaviors.model.moments.labels.approach'),
      step: cruise < 0 ? Math.floor(example.steps / 4) : cruise,
    },
    {
      label: t('studyAifg.steering-behaviors.model.moments.labels.brakingRequest'),
      step: braking < 0 ? Math.floor(example.steps / 2) : braking,
    },
    {
      label: t('studyAifg.steering-behaviors.model.moments.labels.endRun'),
      step: example.steps,
    },
  ];
}

function legendOf(t: StudyTranslate): MotionStudyModel['legend'] {
  return [
    {
      tone: 'other',
      label: t('studyAifg.steering-behaviors.model.legend.labels.upperArrowSeekRequest'),
    },
    {
      tone: 'desired',
      label: t('studyAifg.steering-behaviors.model.legend.labels.lowerArrowArriveRequest'),
    },
    {
      tone: 'actual',
      label: t('studyAifg.steering-behaviors.model.legend.labels.arrowThroughMaraSelected'),
    },
    {
      tone: 'zone',
      label: t('studyAifg.steering-behaviors.model.legend.labels.circleArriveSlowingRadius'),
    },
  ];
}

function inputsOf(t: StudyTranslate): MotionStudyModel['inputs'] {
  return [
    {
      name: 'arrivalEnabled',
      label: t('studyAifg.steering-behaviors.model.inputs.labels.useArriveSeek'),
      unit: t('studyAifg.steering-behaviors.model.inputs.units.choice'),
      min: 0,
      max: 1,
      step: 1,
    },
  ];
}

export function presentStudy(example: BehaviourParameters, t: StudyTranslate): MotionStudyModel {
  const result = behaviourExperiment(example);
  const experiment: BehaviourRun = {
    ...result,
    example,
    chosen: member(example.arrivalEnabled, t),
    alternative: member(result.comparisonEnabled, t),
  };
  const { run, seconds, braking, cruise, chosen } = experiment;
  const frames: readonly MotionFrame[] = run.map((_step, index) => frameOf(t, experiment, index));

  return {
    family: 'motion',
    motion: motionOf(frames, example),
    timeline: timelineOf(t, seconds, run, chosen),
    initialStep: braking < 0 ? 0 : braking,
    moments: momentsOf(t, cruise, example, braking),
    legend: legendOf(t),
    caption: t('studyAifg.steering-behaviors.model.overview.caption'),
    comparison: comparisonOf(t, experiment),
    inputs: inputsOf(t),
  };
}
