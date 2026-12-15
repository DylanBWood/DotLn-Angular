import { length } from '@dotln-angular/scene-engine';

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
  type CombinationParameters,
  type CombinationSample,
  combinationSamples,
  type CombinationState,
  type CombinationStep,
  heavierPriority,
} from './blending-versus-arbitration.simulation';
import { decimal, type MotionDrawingParts } from './presentation';

interface CombinationPair {
  readonly blended: CombinationSample;
  readonly priority: CombinationSample;
  readonly step: number;
}

interface CombinationFrame {
  readonly example: CombinationParameters;
  readonly seconds: number;
  readonly blended: CombinationState;
  readonly priority: CombinationState;
  readonly blendStep: CombinationStep;
  readonly priorityStep: CombinationStep;
  readonly parameterValues: StudyValues;
}

interface CombinationRun {
  readonly example: CombinationParameters;
  readonly seconds: readonly number[];
  readonly blendAccelerations: readonly number[];
  readonly priorityAccelerations: readonly number[];
  readonly heavierAccelerations: readonly number[];
  readonly disagree: number;
  readonly release: number;
}

function winnerLabel(winner: CombinationStep['winner'], t: StudyTranslate): string {
  switch (winner) {
    case 'marshal':
      return t('studyAifg.blending-versus-arbitration.model.winners.marshal');
    case 'destination':
      return t('studyAifg.blending-versus-arbitration.model.winners.destination');
    case 'none':
      return t('studyAifg.blending-versus-arbitration.model.winners.none');
  }
}

const blendLane = -5;

const priorityLane = 5;

function frameWorkedStep(
  t: StudyTranslate,
  { seconds, example, blendStep, priorityStep, blended, priority }: CombinationFrame,
): MotionFrame['worked'] {
  return {
    title: t('studyAifg.blending-versus-arbitration.model.frame.worked.title', {
      seconds: decimal(seconds, 2, 0.000005),
    }),
    lines: [
      t('studyAifg.blending-versus-arbitration.model.frame.worked.steps.signalClampEngineSeek', {
        seconds: decimal(seconds, 2, 0.000005),
        holdSeconds: decimal(example.holdSeconds, 2, 0.000005),
        fadeSeconds: decimal(example.fadeSeconds, 2, 0.000005),
        aSignal: decimal(blendStep.signal, 2, 0.000005),
        aMarshal: decimal(blendStep.marshal.x, 2, 0.000005),
        aGoal: decimal(blendStep.goal.x, 2, 0.000005),
      }),
      t('studyAifg.blending-versus-arbitration.model.frame.worked.steps.blendClip', {
        marshalWeight: decimal(example.marshalWeight, 2, 0.000005),
        aMarshal: decimal(blendStep.marshal.x, 2, 0.000005),
        goalWeight: decimal(example.goalWeight, 2, 0.000005),
        aGoal: decimal(blendStep.goal.x, 2, 0.000005),
        maxAcceleration: decimal(example.maxAcceleration, 2, 0.000005),
        aBlended: decimal(blendStep.blended.x, 2, 0.000005),
      }),
      t(
        'studyAifg.blending-versus-arbitration.model.frame.worked.steps.priorityTestsCappedMarshal',
        {
          bMarshalGroup: decimal(priorityStep.marshalGroup.x, 2, 0.000005),
          epsilon: decimal(example.epsilon, 2, 0.000005),
          bWinner: winnerLabel(priorityStep.winner, t),
          bArbitrated: decimal(priorityStep.arbitrated.x, 2, 0.000005),
        },
      ),
      t('studyAifg.blending-versus-arbitration.model.frame.worked.steps.blendVClipX', {
        blendedVelocity: decimal(blended.velocity, 2, 0.000005),
        aBlended: decimal(blendStep.blended.x, 2, 0.000005),
        timeStep: decimal(example.timeStep, 2, 0.000005),
        maxSpeed: decimal(example.maxSpeed, 2, 0.000005),
        aNextVelocity: decimal(blendStep.next.velocity, 2, 0.000005),
        blendedPosition: decimal(blended.position, 2, 0.000005),
        aNextPosition: decimal(blendStep.next.position, 2, 0.000005),
      }),
      t('studyAifg.blending-versus-arbitration.model.frame.worked.steps.priorityVClipX', {
        priorityVelocity: decimal(priority.velocity, 2, 0.000005),
        bArbitrated: decimal(priorityStep.arbitrated.x, 2, 0.000005),
        timeStep: decimal(example.timeStep, 2, 0.000005),
        maxSpeed: decimal(example.maxSpeed, 2, 0.000005),
        bNextVelocity: decimal(priorityStep.next.velocity, 2, 0.000005),
        priorityPosition: decimal(priority.position, 2, 0.000005),
        bNextPosition: decimal(priorityStep.next.position, 2, 0.000005),
      }),
    ],
    note: t('studyAifg.blending-versus-arbitration.model.frame.worked.note'),
  };
}

function frameValues(
  t: StudyTranslate,
  { parameterValues, seconds, blendStep, blended, priority, priorityStep }: CombinationFrame,
): StudyValues {
  return {
    ...parameterValues,
    elapsed: decimal(seconds, 2, 0.000005),
    signal: decimal(blendStep.signal, 2, 0.000005),
    marshalRequest: decimal(blendStep.marshal.x, 2, 0.000005),
    goalRequest: decimal(blendStep.goal.x, 2, 0.000005),
    blendX: decimal(blended.position, 2, 0.000005),
    blendSpeed: decimal(blended.velocity, 2, 0.000005),
    priorityX: decimal(priority.position, 2, 0.000005),
    prioritySpeed: decimal(priority.velocity, 2, 0.000005),
    blendAcceleration: decimal(blendStep.blended.x, 2, 0.000005),
    priorityAcceleration: decimal(priorityStep.arbitrated.x, 2, 0.000005),
    winner: winnerLabel(priorityStep.winner, t),
  };
}

function frameDrawing(
  t: StudyTranslate,
  { blended, priority, example, blendStep, priorityStep }: CombinationFrame,
): MotionDrawingParts {
  return {
    bodies: [
      {
        id: 'blend',
        x: blended.position,
        y: blendLane,
        tone: 'actual',
        label: t('studyAifg.blending-versus-arbitration.model.frame.bodies.labels.blend'),
      },
      {
        id: 'priority',
        x: priority.position,
        y: priorityLane,
        tone: 'desired',
        label: t('studyAifg.blending-versus-arbitration.model.frame.bodies.labels.priority'),
      },
    ],
    marks: [blendLane, priorityLane].flatMap((y) => [
      {
        x: example.marshalX,
        y,
        shape: 'ring' as const,
        tone: 'other' as const,
        label: t('studyAifg.blending-versus-arbitration.model.frame.marks.labels.marshal'),
      },
      {
        x: example.targetX,
        y,
        shape: 'cross' as const,
        tone: 'target' as const,
        label: t('studyAifg.blending-versus-arbitration.model.frame.marks.labels.delivery'),
      },
    ]),
    links: [blendLane, priorityLane].map((y) => ({
      from: { x: example.marshalX, y },
      to: { x: example.targetX, y },
      tone: 'muted',
    })),
    vectors: [
      { x: blended.position, y: blendLane - 1.5, dx: blendStep.goalGroup.x, dy: 0, tone: 'target' },
      {
        x: blended.position,
        y: blendLane + 1.5,
        dx: blendStep.marshalGroup.x,
        dy: 0,
        tone: 'other',
      },
      { x: blended.position, y: blendLane, dx: blendStep.blended.x, dy: 0, tone: 'actual' },
      {
        x: priority.position,
        y: priorityLane - 1.5,
        dx: priorityStep.goalGroup.x,
        dy: 0,
        tone: 'target',
      },
      {
        x: priority.position,
        y: priorityLane + 1.5,
        dx: priorityStep.marshalGroup.x,
        dy: 0,
        tone: 'other',
      },
      {
        x: priority.position,
        y: priorityLane,
        dx: priorityStep.arbitrated.x,
        dy: 0,
        tone: 'desired',
      },
    ],
  };
}

function frameOf(
  t: StudyTranslate,
  example: CombinationParameters,
  { blended: blendSample, priority: prioritySample, step }: CombinationPair,
): MotionFrame {
  const { state: blended, calculation: blendStep } = blendSample;
  const { state: priority, calculation: priorityStep } = prioritySample;
  const seconds = step * example.timeStep;
  const parameterValues = Object.fromEntries(
    Object.entries(example).map(([key, value]) => [key, String(value)]),
  );
  const frame: CombinationFrame = {
    example,
    seconds,
    blended,
    priority,
    blendStep,
    priorityStep,
    parameterValues,
  };

  return {
    seconds,
    ...frameDrawing(t, frame),
    values: frameValues(t, frame),
    note:
      blendStep.signal === 1 && length(blendStep.blended) <= example.epsilon
        ? t('studyAifg.blending-versus-arbitration.model.frame.notes.bothDestinationMarshalRequest')
        : priorityStep.winner === 'marshal'
          ? t('studyAifg.blending-versus-arbitration.model.frame.notes.fadingMarshalStillWins')
          : t('studyAifg.blending-versus-arbitration.model.frame.notes.marshalNoLongerClears'),
    worked: frameWorkedStep(t, frame),
  };
}

function comparisonTimeline(
  t: StudyTranslate,
  { seconds, example, blendAccelerations, heavierAccelerations }: CombinationRun,
): TimelineModel {
  return {
    title: t('studyAifg.blending-versus-arbitration.model.comparison.timeline.title'),
    xLabel: t('studyAifg.blending-versus-arbitration.model.comparison.timeline.xLabel'),
    yLabel: t('studyAifg.blending-versus-arbitration.model.comparison.timeline.yLabel'),
    seconds,
    reference: 0,
    yRange: [-example.maxAcceleration, example.maxAcceleration],
    series: [
      {
        id: 'original',
        label: t(
          'studyAifg.blending-versus-arbitration.model.comparison.timeline.series.labels.marshalWeight',
          {
            marshalWeight: decimal(example.marshalWeight, 2, 0.000005),
          },
        ),
        tone: 'actual',
        values: blendAccelerations,
      },
      {
        id: 'heavier',
        label: t(
          'studyAifg.blending-versus-arbitration.model.comparison.timeline.series.labels.marshalWeight2',
          { heavierWeight: decimal(example.heavierWeight, 2, 0.000005) },
        ),
        tone: 'desired',
        values: heavierAccelerations,
      },
    ],
  };
}

function comparisonOf(t: StudyTranslate, run: CombinationRun): StudyComparison {
  const { example, seconds, blendAccelerations, heavierAccelerations, disagree } = run;

  return {
    title: t('studyAifg.blending-versus-arbitration.model.comparison.title'),
    intro: t('studyAifg.blending-versus-arbitration.model.comparison.intro', {
      marshalWeight: decimal(example.marshalWeight, 2, 0.000005),
      heavierWeight: decimal(example.heavierWeight, 2, 0.000005),
    }),
    timeline: comparisonTimeline(t, run),
    findings: [
      t(
        'studyAifg.blending-versus-arbitration.model.comparison.findings.startingBlendedAccelerationChanges',
        {
          blendAccelerations: decimal(blendAccelerations[0], 2, 0.000005),
          heavierAccelerations: decimal(heavierAccelerations[0], 2, 0.000005),
        },
      ),
      disagree < 0
        ? t('studyAifg.blending-versus-arbitration.model.comparison.findings.theseInputsProduceNo')
        : t(
            'studyAifg.blending-versus-arbitration.model.comparison.findings.heavierBlendPointsRight',
            {
              disagreementSeconds: decimal(seconds[disagree], 2, 0.000005),
              heavierAccelerationsDisagree: decimal(heavierAccelerations[disagree], 2, 0.000005),
            },
          ),
    ],
  };
}

function timelineOf(
  t: StudyTranslate,
  { seconds, example, blendAccelerations, priorityAccelerations }: CombinationRun,
): TimelineModel {
  return {
    title: t('studyAifg.blending-versus-arbitration.model.timeline.title'),
    xLabel: t('studyAifg.blending-versus-arbitration.model.timeline.xLabel'),
    yLabel: t('studyAifg.blending-versus-arbitration.model.timeline.yLabel'),
    seconds,
    reference: 0,
    yRange: [-example.maxAcceleration, example.maxAcceleration],
    series: [
      {
        id: 'blend',
        label: t(
          'studyAifg.blending-versus-arbitration.model.timeline.series.labels.weightedBlend',
        ),
        tone: 'actual',
        values: blendAccelerations,
      },
      {
        id: 'priority',
        label: t(
          'studyAifg.blending-versus-arbitration.model.timeline.series.labels.marshalFirstArbitration',
        ),
        tone: 'desired',
        values: priorityAccelerations,
      },
    ],
  };
}

function motionOf(
  example: CombinationParameters,
  xPositions: number[],
  frames: MotionFrame[],
): MotionModel {
  return {
    bounds: {
      minX: Math.min(example.marshalX, ...xPositions) - 3,
      maxX: Math.max(example.targetX, ...xPositions) + 3,
      minY: blendLane - 4,
      maxY: priorityLane + 4,
    },
    frames,
    trail: true,
  };
}

function momentsOf(
  t: StudyTranslate,
  { example, release }: CombinationRun,
): MotionStudyModel['moments'] {
  return [
    {
      label: t('studyAifg.blending-versus-arbitration.model.moments.labels.equalOpposingRequests'),
      step: 0,
    },
    {
      label: t('studyAifg.blending-versus-arbitration.model.moments.labels.signalStartsFading'),
      step: Math.min(example.steps, Math.ceil(example.holdSeconds / example.timeStep)),
    },
    {
      label: t('studyAifg.blending-versus-arbitration.model.moments.labels.beforeRelease'),
      step: Math.max(0, release - 1),
    },
    {
      label: t('studyAifg.blending-versus-arbitration.model.moments.labels.deliveryTakesPriority'),
      step: release,
    },
    {
      label: t('studyAifg.blending-versus-arbitration.model.moments.labels.laterMotion'),
      step: example.steps,
    },
  ];
}

function legendOf(t: StudyTranslate): MotionStudyModel['legend'] {
  return [
    {
      tone: 'target',
      label: t('studyAifg.blending-versus-arbitration.model.legend.labels.deliveryRequest'),
    },
    {
      tone: 'other',
      label: t(
        'studyAifg.blending-versus-arbitration.model.legend.labels.marshalRequestAfterWeighting',
      ),
    },
    {
      tone: 'actual',
      label: t(
        'studyAifg.blending-versus-arbitration.model.legend.labels.blendedAccelerationTrolley',
      ),
    },
    {
      tone: 'desired',
      label: t(
        'studyAifg.blending-versus-arbitration.model.legend.labels.arbitratedAccelerationTrolley',
      ),
    },
  ];
}

export function presentStudy(example: CombinationParameters, t: StudyTranslate): MotionStudyModel {
  const blendedSamples = combinationSamples(example, 'blend');
  const prioritySamples = combinationSamples(example, 'priority');
  const heavierSamples = combinationSamples(example, 'blend', example.heavierWeight);
  const frames = blendedSamples.map((sample, step) =>
    frameOf(t, example, { blended: sample, priority: prioritySamples[step], step }),
  );
  const seconds = frames.map((frame) => frame.seconds);
  const blendAccelerations = blendedSamples.map(({ calculation }) => calculation.acceleration);
  const priorityAccelerations = prioritySamples.map(({ calculation }) => calculation.acceleration);
  const heavierAccelerations = heavierSamples.map(({ calculation }) => calculation.acceleration);
  const release = Math.min(
    example.steps,
    Math.ceil((example.holdSeconds + example.fadeSeconds) / example.timeStep),
  );
  const disagree = heavierAccelerations.findIndex(
    (value, step) => value > 0 && heavierPriority(prioritySamples[step].calculation, example) < 0,
  );
  const xPositions = frames.flatMap((frame) => [
    ...frame.bodies.map(({ x }) => x),
    ...(frame.vectors ?? []).map(({ x, dx }) => x + dx),
  ]);
  const run: CombinationRun = {
    example,
    seconds,
    blendAccelerations,
    priorityAccelerations,
    heavierAccelerations,
    disagree,
    release,
  };

  return {
    family: 'motion',
    motion: motionOf(example, xPositions, frames),
    timeline: timelineOf(t, run),
    initialStep: release,
    moments: momentsOf(t, run),
    legend: legendOf(t),
    caption: t('studyAifg.blending-versus-arbitration.model.overview.caption'),
    comparison: comparisonOf(t, run),
  };
}
