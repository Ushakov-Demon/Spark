// Made by `npx tsx scripts/domains.ts` from the folders beside it — do not edit by hand: add a law as a folder, a formula as a file in it.
import type { FormulaSpec, LawSpec } from '../../../knowledge/types.js';
import law_addingForces from './adding-forces/law.js';
import formula_addingForces_resultantOpposite from './adding-forces/resultant-opposite.js';
import formula_addingForces_resultant from './adding-forces/resultant.js';
import law_archimedes from './archimedes/law.js';
import formula_archimedes_boundaryShare from './archimedes/boundary-share.js';
import formula_archimedes_buoyantByWeighing from './archimedes/buoyant-by-weighing.js';
import formula_archimedes_buoyantForce from './archimedes/buoyant-force.js';
import formula_archimedes_buoyantVolume from './archimedes/buoyant-volume.js';
import formula_archimedes_densityByWeighing from './archimedes/density-by-weighing.js';
import formula_archimedes_liftingForce from './archimedes/lifting-force.js';
import formula_archimedes_submergedShare from './archimedes/submerged-share.js';
import law_area from './area/law.js';
import formula_area_ballVolume from './area/ball-volume.js';
import formula_area_circleArea from './area/circle-area.js';
import formula_area_paletteArea from './area/palette-area.js';
import formula_area_prismSide from './area/prism-side.js';
import formula_area_prismVolume from './area/prism-volume.js';
import formula_area_rectangleArea from './area/rectangle-area.js';
import formula_area_sphereArea from './area/sphere-area.js';
import law_atmosphericPressure from './atmospheric-pressure/law.js';
import formula_atmosphericPressure_atmosphereSyringe from './atmospheric-pressure/atmosphere-syringe.js';
import formula_atmosphericPressure_barometric from './atmospheric-pressure/barometric.js';
import law_averageSpeed from './average-speed/law.js';
import formula_averageSpeed_averageSpeed from './average-speed/average-speed.js';
import law_boyleMariotte from './boyle-mariotte/law.js';
import formula_boyleMariotte_boyle from './boyle-mariotte/boyle.js';
import formula_boyleMariotte_isothermalPressure from './boyle-mariotte/isothermal-pressure.js';
import law_compressibility from './compressibility/law.js';
import formula_compressibility_compressibility from './compressibility/compressibility.js';
import law_density from './density/law.js';
import formula_density_densityMass from './density/density-mass.js';
import formula_density_densityVolume from './density/density-volume.js';
import formula_density_density from './density/density.js';
import law_efficiency from './efficiency/law.js';
import formula_efficiency_efficiency from './efficiency/efficiency.js';
import law_friction from './friction/law.js';
import formula_friction_frictionCoefficient from './friction/friction-coefficient.js';
import formula_friction_friction from './friction/friction.js';
import law_gearTransmission from './gear-transmission/law.js';
import formula_gearTransmission_gearDirection from './gear-transmission/gear-direction.js';
import formula_gearTransmission_gearRatio from './gear-transmission/gear-ratio.js';
import law_hagenPoiseuille from './hagen-poiseuille/law.js';
import formula_hagenPoiseuille_pipeOutflowSpeed from './hagen-poiseuille/pipe-outflow-speed.js';
import formula_hagenPoiseuille_poiseuille from './hagen-poiseuille/poiseuille.js';
import formula_hagenPoiseuille_reynolds from './hagen-poiseuille/reynolds.js';
import law_hooke from './hooke/law.js';
import formula_hooke_elasticEnergy from './hooke/elastic-energy.js';
import formula_hooke_hooke from './hooke/hooke.js';
import formula_hooke_newtonLength from './hooke/newton-length.js';
import formula_hooke_stiffness from './hooke/stiffness.js';
import formula_hooke_stretch from './hooke/stretch.js';
import law_hydrostaticParadox from './hydrostatic-paradox/law.js';
import formula_hydrostaticParadox_bottomForce from './hydrostatic-paradox/bottom-force.js';
import law_inertia from './inertia/law.js';
import formula_inertia_massRatio from './inertia/mass-ratio.js';
import law_keplerThird from './kepler-third/law.js';
import formula_keplerThird_keplerThird from './kepler-third/kepler-third.js';
import formula_keplerThird_orbitPerigee from './kepler-third/orbit-perigee.js';
import formula_keplerThird_orbitPeriod from './kepler-third/orbit-period.js';
import law_lever from './lever/law.js';
import formula_lever_moment from './lever/moment.js';
import formula_lever_supportForce from './lever/support-force.js';
import law_mapScale from './map-scale/law.js';
import formula_mapScale_arcLength from './map-scale/arc-length.js';
import formula_mapScale_greatCircle from './map-scale/great-circle.js';
import formula_mapScale_mapScale from './map-scale/map-scale.js';
import formula_mapScale_modelLength from './map-scale/model-length.js';
import formula_mapScale_modelScale from './map-scale/model-scale.js';
import law_mechanicalEnergy from './mechanical-energy/law.js';
import formula_mechanicalEnergy_kineticEnergy from './mechanical-energy/kinetic-energy.js';
import formula_mechanicalEnergy_potentialEnergy from './mechanical-energy/potential-energy.js';
import formula_mechanicalEnergy_riseHeight from './mechanical-energy/rise-height.js';
import formula_mechanicalEnergy_rollingAcceleration from './mechanical-energy/rolling-acceleration.js';
import formula_mechanicalEnergy_rollingSpeed from './mechanical-energy/rolling-speed.js';
import law_mechanicalWork from './mechanical-work/law.js';
import formula_mechanicalWork_workDistance from './mechanical-work/work-distance.js';
import formula_mechanicalWork_work from './mechanical-work/work.js';
import law_pascal from './pascal/law.js';
import formula_pascal_hydraulic from './pascal/hydraulic.js';
import law_pendulum from './pendulum/law.js';
import formula_pendulum_conicalPeriod from './pendulum/conical-period.js';
import formula_pendulum_pendulumPeriodAt from './pendulum/pendulum-period-at.js';
import formula_pendulum_pendulum from './pendulum/pendulum.js';
import law_period from './period/law.js';
import formula_period_countTime from './period/count-time.js';
import formula_period_frequency from './period/frequency.js';
import formula_period_periodSpeed from './period/period-speed.js';
import formula_period_period from './period/period.js';
import formula_power_power from './power/power.js';
import law_pressure from './pressure/law.js';
import formula_pressure_balancedHeight from './pressure/balanced-height.js';
import formula_pressure_communicatingVessels from './pressure/communicating-vessels.js';
import formula_pressure_hydrostaticDensity from './pressure/hydrostatic-density.js';
import formula_pressure_hydrostaticDepth from './pressure/hydrostatic-depth.js';
import formula_pressure_hydrostaticPressure from './pressure/hydrostatic-pressure.js';
import formula_pressure_pressureForce from './pressure/pressure-force.js';
import formula_pressure_pressure from './pressure/pressure.js';
import law_pulley from './pulley/law.js';
import formula_pulley_pulley from './pulley/pulley.js';
import formula_pulley_ropeTravel from './pulley/rope-travel.js';
import law_rowMethod from './row-method/law.js';
import formula_rowMethod_rowLength from './row-method/row-length.js';
import formula_rowMethod_rowSize from './row-method/row-size.js';
import law_scaleDivision from './scale-division/law.js';
import formula_scaleDivision_scaleDivision from './scale-division/scale-division.js';
import law_sunAndTime from './sun-and-time/law.js';
import formula_sunAndTime_calendarDrift from './sun-and-time/calendar-drift.js';
import formula_sunAndTime_dayAngle from './sun-and-time/day-angle.js';
import formula_sunAndTime_equationOfTime from './sun-and-time/equation-of-time.js';
import formula_sunAndTime_hourAngle from './sun-and-time/hour-angle.js';
import formula_sunAndTime_meridianShift from './sun-and-time/meridian-shift.js';
import formula_sunAndTime_noonLatitude from './sun-and-time/noon-latitude.js';
import formula_sunAndTime_shadowAltitude from './sun-and-time/shadow-altitude.js';
import formula_sunAndTime_shadowLength from './sun-and-time/shadow-length.js';
import formula_sunAndTime_solarDeclination from './sun-and-time/solar-declination.js';
import formula_sunAndTime_solarNoonClock from './sun-and-time/solar-noon-clock.js';
import formula_sunAndTime_sunAltitude from './sun-and-time/sun-altitude.js';
import law_torricelliOutflow from './torricelli-outflow/law.js';
import formula_torricelliOutflow_torricelli from './torricelli-outflow/torricelli.js';
import law_turningAndStraight from './turning-and-straight/law.js';
import formula_turningAndStraight_woundLength from './turning-and-straight/wound-length.js';
import formula_turningAndStraight_woundTurns from './turning-and-straight/wound-turns.js';
import law_uniformAcceleration from './uniform-acceleration/law.js';
import formula_uniformAcceleration_acceleratedPath from './uniform-acceleration/accelerated-path.js';
import formula_uniformAcceleration_acceleratedSpeed from './uniform-acceleration/accelerated-speed.js';
import formula_uniformAcceleration_acceleratedTime from './uniform-acceleration/accelerated-time.js';
import law_uniformMotion from './uniform-motion/law.js';
import formula_uniformMotion_crossedPath from './uniform-motion/crossed-path.js';
import formula_uniformMotion_speed from './uniform-motion/speed.js';
import formula_uniformMotion_travelTime from './uniform-motion/travel-time.js';
import formula_uniformMotion_uniformPath from './uniform-motion/uniform-path.js';
import law_universalGravitation from './universal-gravitation/law.js';
import formula_universalGravitation_circularSpeed from './universal-gravitation/circular-speed.js';
import formula_universalGravitation_escapeSpeed from './universal-gravitation/escape-speed.js';
import formula_universalGravitation_gravityAt from './universal-gravitation/gravity-at.js';
import formula_universalGravitation_gravityForce from './universal-gravitation/gravity-force.js';
import law_weight from './weight/law.js';
import formula_weight_weightMass from './weight/weight-mass.js';
import formula_weight_weightPerMass from './weight/weight-per-mass.js';
import formula_weight_weight from './weight/weight.js';

export const MECHANICS_LAWS: readonly LawSpec[] = [
  law_addingForces,
  law_archimedes,
  law_area,
  law_atmosphericPressure,
  law_averageSpeed,
  law_boyleMariotte,
  law_compressibility,
  law_density,
  law_efficiency,
  law_friction,
  law_gearTransmission,
  law_hagenPoiseuille,
  law_hooke,
  law_hydrostaticParadox,
  law_inertia,
  law_keplerThird,
  law_lever,
  law_mapScale,
  law_mechanicalEnergy,
  law_mechanicalWork,
  law_pascal,
  law_pendulum,
  law_period,
  law_pressure,
  law_pulley,
  law_rowMethod,
  law_scaleDivision,
  law_sunAndTime,
  law_torricelliOutflow,
  law_turningAndStraight,
  law_uniformAcceleration,
  law_uniformMotion,
  law_universalGravitation,
  law_weight,
];

export const MECHANICS_FORMULAS: readonly FormulaSpec[] = [
  formula_addingForces_resultantOpposite,
  formula_addingForces_resultant,
  formula_archimedes_boundaryShare,
  formula_archimedes_buoyantByWeighing,
  formula_archimedes_buoyantForce,
  formula_archimedes_buoyantVolume,
  formula_archimedes_densityByWeighing,
  formula_archimedes_liftingForce,
  formula_archimedes_submergedShare,
  formula_area_ballVolume,
  formula_area_circleArea,
  formula_area_paletteArea,
  formula_area_prismSide,
  formula_area_prismVolume,
  formula_area_rectangleArea,
  formula_area_sphereArea,
  formula_atmosphericPressure_atmosphereSyringe,
  formula_atmosphericPressure_barometric,
  formula_averageSpeed_averageSpeed,
  formula_boyleMariotte_boyle,
  formula_boyleMariotte_isothermalPressure,
  formula_compressibility_compressibility,
  formula_density_densityMass,
  formula_density_densityVolume,
  formula_density_density,
  formula_efficiency_efficiency,
  formula_friction_frictionCoefficient,
  formula_friction_friction,
  formula_gearTransmission_gearDirection,
  formula_gearTransmission_gearRatio,
  formula_hagenPoiseuille_pipeOutflowSpeed,
  formula_hagenPoiseuille_poiseuille,
  formula_hagenPoiseuille_reynolds,
  formula_hooke_elasticEnergy,
  formula_hooke_hooke,
  formula_hooke_newtonLength,
  formula_hooke_stiffness,
  formula_hooke_stretch,
  formula_hydrostaticParadox_bottomForce,
  formula_inertia_massRatio,
  formula_keplerThird_keplerThird,
  formula_keplerThird_orbitPerigee,
  formula_keplerThird_orbitPeriod,
  formula_lever_moment,
  formula_lever_supportForce,
  formula_mapScale_arcLength,
  formula_mapScale_greatCircle,
  formula_mapScale_mapScale,
  formula_mapScale_modelLength,
  formula_mapScale_modelScale,
  formula_mechanicalEnergy_kineticEnergy,
  formula_mechanicalEnergy_potentialEnergy,
  formula_mechanicalEnergy_riseHeight,
  formula_mechanicalEnergy_rollingAcceleration,
  formula_mechanicalEnergy_rollingSpeed,
  formula_mechanicalWork_workDistance,
  formula_mechanicalWork_work,
  formula_pascal_hydraulic,
  formula_pendulum_conicalPeriod,
  formula_pendulum_pendulumPeriodAt,
  formula_pendulum_pendulum,
  formula_period_countTime,
  formula_period_frequency,
  formula_period_periodSpeed,
  formula_period_period,
  formula_power_power,
  formula_pressure_balancedHeight,
  formula_pressure_communicatingVessels,
  formula_pressure_hydrostaticDensity,
  formula_pressure_hydrostaticDepth,
  formula_pressure_hydrostaticPressure,
  formula_pressure_pressureForce,
  formula_pressure_pressure,
  formula_pulley_pulley,
  formula_pulley_ropeTravel,
  formula_rowMethod_rowLength,
  formula_rowMethod_rowSize,
  formula_scaleDivision_scaleDivision,
  formula_sunAndTime_calendarDrift,
  formula_sunAndTime_dayAngle,
  formula_sunAndTime_equationOfTime,
  formula_sunAndTime_hourAngle,
  formula_sunAndTime_meridianShift,
  formula_sunAndTime_noonLatitude,
  formula_sunAndTime_shadowAltitude,
  formula_sunAndTime_shadowLength,
  formula_sunAndTime_solarDeclination,
  formula_sunAndTime_solarNoonClock,
  formula_sunAndTime_sunAltitude,
  formula_torricelliOutflow_torricelli,
  formula_turningAndStraight_woundLength,
  formula_turningAndStraight_woundTurns,
  formula_uniformAcceleration_acceleratedPath,
  formula_uniformAcceleration_acceleratedSpeed,
  formula_uniformAcceleration_acceleratedTime,
  formula_uniformMotion_crossedPath,
  formula_uniformMotion_speed,
  formula_uniformMotion_travelTime,
  formula_uniformMotion_uniformPath,
  formula_universalGravitation_circularSpeed,
  formula_universalGravitation_escapeSpeed,
  formula_universalGravitation_gravityAt,
  formula_universalGravitation_gravityForce,
  formula_weight_weightMass,
  formula_weight_weightPerMass,
  formula_weight_weight,
];
