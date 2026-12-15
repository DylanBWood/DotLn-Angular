import { slotPosition } from '@dotln-angular/scene-engine';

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
  assignedTarget,
  coordinatedMovementFrames,
  type CoordinatedMovementParameters,
  type CoordinatedMovementSample,
  coordinatedMovementSamples,
  type CoordinatedMovementState,
  coordinationErrors,
  crew,
} from './coordinated-movement.simulation';
import {
  boundsOfPoints,
  decimal,
  type MotionDrawingParts,
  motionPoints,
  vectorText,
} from './presentation';

type CameraReadout = CoordinatedMovementSample['readout'];

interface CoordinatedMovementFrame {
  readonly example: CoordinatedMovementParameters;
  readonly seconds: number;
  readonly state: CoordinatedMovementState;
  readonly errors: CameraReadout['errors'];
  readonly readout: CameraReadout;
}

interface CoordinatedMovementRun {
  readonly example: CoordinatedMovementParameters;
  readonly seconds: readonly number[];
  readonly errors: readonly CameraReadout['errors'][];
  readonly normalPeak: number;
  readonly slowPeak: number;
  readonly slowErrors: readonly CameraReadout['errors'][];
  readonly initialStep: number;
}

function crewLabel(id: string, t: StudyTranslate): string {
  switch (id) {
    case 'scanner':
      return t('studyAifg.coordinated-movement.model.crewLabels.scanner');
    case 'camera':
      return t('studyAifg.coordinated-movement.model.crewLabels.camera');
    case 'radio':
      return t('studyAifg.coordinated-movement.model.crewLabels.radio');
    default:
      throw new Error('The survey member needs a presentation label.');
  }
}

function frameWorkedStep(
  t: StudyTranslate,
  { state, example, readout }: CoordinatedMovementFrame,
): MotionFrame['worked'] {
  const {
    seconds,
    camera,
    next,
    target,
    acceleration,
    gap,
    stop,
    desiredSpeed,
    desired,
    requested,
    nextCamera,
  } = readout;

  if (!next || !target || !acceleration || !nextCamera) return samplingEnd(readout, t);
  return {
    title: t('studyAifg.coordinated-movement.model.frame.worked.titles.cameraFollowsMovedSlot', {
      seconds: decimal(seconds, 4),
      nextSeconds: decimal(seconds + example.timeStep, 4),
    }),
    lines: [
      t(
        'studyAifg.coordinated-movement.model.frame.worked.steps.advanceFormationMovesSharedAnchor',
        {
          formationAnchor: vectorText(state.formation.anchor, 4),
          nextFormationAnchor: vectorText(next.formation.anchor, 4),
          target: vectorText(target, 4),
        },
      ),
      t('studyAifg.coordinated-movement.model.frame.worked.steps.distanceCameraTargetSpeed', {
        cameraPosition: vectorText(camera.position, 4),
        gap: decimal(gap, 4),
        desiredSpeed: decimal(desiredSpeed, 4),
        cameraMaxSpeed: decimal(camera.maxSpeed, 4),
        slowRadius: decimal(example.slowRadius, 4),
        stop: decimal(stop, 4),
      }),
      t(
        'studyAifg.coordinated-movement.model.frame.worked.steps.requestedAccelerationPublicArrive',
        {
          desired: vectorText(desired, 4),
          cameraVelocity: vectorText(camera.velocity, 4),
          responseTime: decimal(example.responseTime, 4),
          requested: vectorText(requested, 4),
          maxAcceleration: decimal(example.maxAcceleration, 4),
          acceleration: vectorText(acceleration, 4),
        },
      ),
      t('studyAifg.coordinated-movement.model.frame.worked.steps.velocityClipLength', {
        cameraVelocity: vectorText(camera.velocity, 4),
        acceleration: vectorText(acceleration, 4),
        timeStep: decimal(example.timeStep, 4),
        cameraMaxSpeed: decimal(camera.maxSpeed, 4),
        nextCameraVelocity: vectorText(nextCamera.velocity, 4),
      }),
      t('studyAifg.coordinated-movement.model.frame.worked.steps.positionCameraPosition', {
        cameraPosition: vectorText(camera.position, 4),
        nextCameraVelocity: vectorText(nextCamera.velocity, 4),
        timeStep: decimal(example.timeStep, 4),
        nextCameraPosition: vectorText(nextCamera.position, 4),
      }),
    ],
    note: t('studyAifg.coordinated-movement.model.frame.worked.notes.anchorReadsAllPrevious'),
  };
}

function samplingEnd({ seconds, errors }: CameraReadout, t: StudyTranslate): MotionFrame['worked'] {
  return {
    title: t('studyAifg.coordinated-movement.model.frame.worked.titles.surveySamplingEnds', {
      seconds: decimal(seconds, 4),
    }),
    lines: [],
    note: t('studyAifg.coordinated-movement.model.frame.worked.notes.cameraRemainingSlotError', {
      errorsCamera: decimal(errors.camera, 4),
    }),
  };
}

function frameValues(
  t: StudyTranslate,
  { example, state, seconds, errors }: CoordinatedMovementFrame,
): StudyValues {
  return {
    ...Object.fromEntries(Object.entries(example).map(([key, value]) => [key, String(value)])),
    ...Object.fromEntries(
      state.members.flatMap((member) => [
        [`${member.id}X`, decimal(member.position.x, 4)],
        [`${member.id}Y`, decimal(member.position.y, 4)],
      ]),
    ),
    seconds: decimal(seconds, 4),
    anchorX: decimal(state.formation.anchor.x, 4),
    anchorY: decimal(state.formation.anchor.y, 4),
    cameraError: decimal(errors.camera, 4),
    meanError: decimal(errors.mean, 4),
    anchorLag: decimal(errors.anchorLag, 4),
    slotTargets: crew
      .map(({ id }) =>
        t('studyAifg.coordinated-movement.model.frame.values.slotTargets', {
          label: crewLabel(id, t),
          assignedTarget: vectorText(assignedTarget(state.formation, id), 4),
        }),
      )
      .join('; '),
    memberVelocities: state.members
      .map((member) =>
        t('studyAifg.coordinated-movement.model.frame.values.memberVelocities', {
          memberLabel: crewLabel(member.id, t),
          memberVelocity: vectorText(member.velocity, 4),
        }),
      )
      .join('; '),
  };
}

function frameDrawing(
  t: StudyTranslate,
  { state, example }: CoordinatedMovementFrame,
): MotionDrawingParts {
  return {
    bodies: state.members.map((member) => ({
      id: member.id,
      ...member.position,
      heading: Math.atan2(member.heading.y, member.heading.x),
      label: crewLabel(member.id, t),
      tone: member.id === 'camera' ? 'actual' : 'other',
    })),
    marks: [
      ...state.formation.assignment.map(({ slot }) => ({
        ...slotPosition(state.formation, slot),
        shape: 'ring' as const,
        tone: 'desired' as const,
      })),
      { ...state.formation.anchor, shape: 'dot', tone: 'muted' },
      {
        x: example.targetX,
        y: example.targetY,
        shape: 'cross',
        tone: 'target',
        label: t('studyAifg.coordinated-movement.model.frame.marks.labels.gate'),
      },
    ],
    links: state.members.map((member) => ({
      from: member.position,
      to: assignedTarget(state.formation, member.id),
      tone: 'desired',
    })),
  };
}

function frameOf(
  t: StudyTranslate,
  example: CoordinatedMovementParameters,
  { state, readout }: CoordinatedMovementSample,
  step: number,
): MotionFrame {
  const { seconds, errors } = readout;
  const frame: CoordinatedMovementFrame = { example, seconds, state, errors, readout };

  return {
    seconds,
    ...frameDrawing(t, frame),
    values: frameValues(t, frame),
    note:
      step === 0
        ? t('studyAifg.coordinated-movement.model.frame.notes.everyRobotOwnsDistinct')
        : t('studyAifg.coordinated-movement.model.frame.notes.ringsMoveAnchorRobots'),
    worked: frameWorkedStep(t, frame),
  };
}

function comparisonTimeline(
  t: StudyTranslate,
  { seconds, normalPeak, slowPeak, example, errors, slowErrors }: CoordinatedMovementRun,
): TimelineModel {
  return {
    title: t('studyAifg.coordinated-movement.model.comparison.timeline.title'),
    xLabel: t('studyAifg.coordinated-movement.model.comparison.timeline.xLabel'),
    yLabel: t('studyAifg.coordinated-movement.model.comparison.timeline.yLabel'),
    seconds,
    yRange: [0, Math.max(normalPeak, slowPeak, 1) * 1.1],
    series: [
      {
        id: 'normal',
        label: t(
          'studyAifg.coordinated-movement.model.comparison.timeline.series.labels.greenCameraSpeed',
          {
            cameraSpeed: example.cameraSpeed,
          },
        ),
        tone: 'actual',
        values: errors.map(({ camera }) => camera),
      },
      {
        id: 'slow',
        label: t(
          'studyAifg.coordinated-movement.model.comparison.timeline.series.labels.amberCameraSpeed',
          { failureCameraSpeed: example.failureCameraSpeed },
        ),
        tone: 'desired',
        values: slowErrors.map(({ camera }) => camera),
      },
    ],
  };
}

function comparisonOf(t: StudyTranslate, run: CoordinatedMovementRun): StudyComparison {
  const { example, normalPeak, slowPeak, errors, slowErrors } = run;

  return {
    title: t('studyAifg.coordinated-movement.model.comparison.title'),
    intro: t('studyAifg.coordinated-movement.model.comparison.intro', {
      cameraSpeed: example.cameraSpeed,
      failureCameraSpeed: example.failureCameraSpeed,
      timeStep: example.timeStep,
    }),
    timeline: comparisonTimeline(t, run),
    findings: [
      t('studyAifg.coordinated-movement.model.comparison.findings.cameraPeakSlotErrors', {
        normalPeak: decimal(normalPeak, 4),
        slowPeak: decimal(slowPeak, 4),
        errorsCamera: decimal(errors[errors.length - 1].camera, 4),
        slowErrorsCamera: decimal(slowErrors[slowErrors.length - 1].camera, 4),
      }),
      example.cameraSpeed === example.failureCameraSpeed
        ? t('studyAifg.coordinated-movement.model.comparison.findings.twoSpeedLimitsNow')
        : t('studyAifg.coordinated-movement.model.comparison.findings.assignmentStaysIntactBoth'),
    ],
    note: t('studyAifg.coordinated-movement.model.comparison.note'),
  };
}

function timelineOf(t: StudyTranslate, { seconds, errors }: CoordinatedMovementRun): TimelineModel {
  return {
    title: t('studyAifg.coordinated-movement.model.timeline.title'),
    xLabel: t('studyAifg.coordinated-movement.model.timeline.xLabel'),
    yLabel: t('studyAifg.coordinated-movement.model.timeline.yLabel'),
    seconds,
    series: [
      {
        id: 'camera',
        label: t(
          'studyAifg.coordinated-movement.model.timeline.series.labels.greenCameraSlotError',
        ),
        tone: 'actual',
        values: errors.map(({ camera }) => camera),
      },
      {
        id: 'mean',
        label: t('studyAifg.coordinated-movement.model.timeline.series.labels.amberMeanSlotError'),
        tone: 'desired',
        values: errors.map(({ mean }) => mean),
      },
    ],
  };
}

function motionOf(
  frames: readonly MotionFrame[],
  example: CoordinatedMovementParameters,
): MotionModel {
  const padding = Math.max(example.spacing, 1);
  return { frames, trail: true, bounds: boundsOfPoints(motionPoints(frames), padding) };
}

function momentsOf(
  t: StudyTranslate,
  { initialStep, example }: CoordinatedMovementRun,
): MotionStudyModel['moments'] {
  return [
    { label: t('studyAifg.coordinated-movement.model.moments.labels.assignedAbreast'), step: 0 },
    { label: t('studyAifg.coordinated-movement.model.moments.labels.targetsMoveFirst'), step: 1 },
    {
      label: t('studyAifg.coordinated-movement.model.moments.labels.followingPattern'),
      step: initialStep,
    },
    {
      label: t('studyAifg.coordinated-movement.model.moments.labels.samplingHorizon'),
      step: example.steps,
    },
  ];
}

function legendOf(t: StudyTranslate): MotionStudyModel['legend'] {
  return [
    {
      tone: 'actual',
      label: t('studyAifg.coordinated-movement.model.legend.labels.greenCameraSlotError'),
    },
    { tone: 'other', label: t('studyAifg.coordinated-movement.model.legend.labels.scannerRadio') },
    {
      tone: 'desired',
      label: t('studyAifg.coordinated-movement.model.legend.labels.amberRingsSlotsLines'),
    },
    {
      tone: 'muted',
      label: t('studyAifg.coordinated-movement.model.legend.labels.smallDotSharedAnchor'),
    },
    {
      tone: 'target',
      label: t('studyAifg.coordinated-movement.model.legend.labels.crossSurveyGate'),
    },
  ];
}

function inputsOf(t: StudyTranslate): MotionStudyModel['inputs'] {
  return [
    {
      name: 'cameraSpeed',
      label: t('studyAifg.coordinated-movement.model.inputs.labels.cameraSpeedLimit'),
      unit: t('studyAifg.coordinated-movement.model.inputs.units.speed'),
      min: 0.5,
      max: 8,
      step: 0.5,
    },
    {
      name: 'anchorSpeed',
      label: t('studyAifg.coordinated-movement.model.inputs.labels.anchorPlanningSpeed'),
      unit: t('studyAifg.coordinated-movement.model.inputs.units.planningSpeed'),
      min: 0.25,
      max: 2,
      step: 0.25,
    },
  ];
}

export function presentStudy(
  example: CoordinatedMovementParameters,
  t: StudyTranslate,
): MotionStudyModel {
  const samples = coordinatedMovementSamples(example);
  const states = samples.map(({ state }) => state);
  const slow = coordinatedMovementFrames({ ...example, cameraSpeed: example.failureCameraSpeed });
  const frames = samples.map((sample, step) => frameOf(t, example, sample, step));
  const seconds = frames.map(({ seconds: time }) => time);
  const errors = states.map(coordinationErrors);
  const slowErrors = slow.map(coordinationErrors);
  const normalPeak = Math.max(...errors.map(({ camera }) => camera));
  const slowPeak = Math.max(...slowErrors.map(({ camera }) => camera));
  const initialStep = Math.floor(example.steps / 3);
  const run: CoordinatedMovementRun = {
    example,
    seconds,
    errors,
    normalPeak,
    slowPeak,
    slowErrors,
    initialStep,
  };

  return {
    family: 'motion',
    motion: motionOf(frames, example),
    timeline: timelineOf(t, run),
    initialStep,
    moments: momentsOf(t, run),
    legend: legendOf(t),
    caption: t('studyAifg.coordinated-movement.model.overview.caption'),
    comparison: comparisonOf(t, run),
    inputs: inputsOf(t),
  };
}
