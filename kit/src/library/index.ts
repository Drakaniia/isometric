/**
 * The drawing library. Every drawing is a model; the gallery, the examples
 * and the tests all read this list.
 */
import type { Drawing } from '../model.js';
import { additions } from './catalog/additions.js';
import { shapes } from './shapes.js';
import { infrastructure, web } from './catalog/network.js';
import { intelligence } from './catalog/intelligence.js';
import { health } from './catalog/health.js';
import { status } from './catalog/status.js';
import { arrows } from './catalog/arrows.js';
import { timeDrawings } from './catalog/time.js';
import { media } from './catalog/media.js';
import { peopleDrawings, communication } from './catalog/communication.js';
import { landscape } from './catalog/landscape.js';
import { maps } from './catalog/maps.js';
import { construction } from './catalog/construction.js';
import { industry } from './catalog/industry.js';
import { logistics, ambulance } from './catalog/vehicles.js';
import { commerce } from './catalog/commerce.js';
import { ui, charts } from './catalog/interface.js';
import { files } from './catalog/office.js';
import login from './login.js';
import kanban from './kanban.js';
import devices from './devices.js';
import settings from './settings.js';
import serverRack from './server-rack.js';
import { printer, mapPin, rocket } from './icons-a.js';
import { mug, trash, homes, trophy, target } from './icons-b.js';
import { database, folder, envelope, shield, cart, barChart, hourglass, terminal } from './icons-c.js';
import { engine, aiWorkflow, roboticArm, building, speaker } from './scenes-b.js';
import { dataCenter, containerCluster, tapeLibrary, dataPipeline, storageArray } from './infrastructure.js';
import { codeEditor, ciPipeline, siteBuilder, gitGraph, bugHunt } from './code-web.js';
import { gpuServer, neuralNetwork, robotAssistant, autonomousCar, visionInspection } from './ai.js';
import { analyticsDashboard, chatApp, pricingPage, calendarScheduler, uiLayers } from './interface.js';
import { stackedColumns, pieChart, candlestickChart, scatterPlot, conversionFunnel, heatmap3d, areaChart } from './charts.js';
import { cncMill, windTurbine, powerStation, refinery, bottlingLine } from './industry.js';
import { warehouse, containerPort, sortingHub, loadingDock, lastMile } from './logistics.js';
import { satelliteUplink, cellTower, videoCall, mailbox, deskPhone } from './communication.js';
import { storefront, checkoutLane, groceryAisle, vendingMachines, atmKiosk } from './commerce.js';
import { filmSet, recordingStudio, djBooth } from './media.js';
import { editingSuite, cinemaTheater } from './media-b.js';
import { teamMeeting, classroom, orgChart, supportCenter, keynoteStage } from './people.js';
import { bankVault, firewallGateway, accessCheckpoint, encryptionLine } from './security.js';
import { securityOperations, uptimeStatus } from './status.js';
import { clockTower, clockwork, orrery } from './time.js';
import { projectTimeline, stationPlatform } from './time-b.js';

const originals: Drawing[] = [
  // Scenes
  login, kanban, devices, settings, serverRack, aiWorkflow, engine, roboticArm, building, speaker,
  dataCenter, containerCluster, tapeLibrary, dataPipeline, storageArray,
  codeEditor, ciPipeline, siteBuilder, gitGraph, bugHunt,
  gpuServer, neuralNetwork, robotAssistant, autonomousCar, visionInspection,
  analyticsDashboard, chatApp, pricingPage, calendarScheduler, uiLayers,
  stackedColumns, pieChart, candlestickChart, scatterPlot, conversionFunnel, heatmap3d, areaChart,
  cncMill, windTurbine, powerStation, refinery, bottlingLine,
  warehouse, containerPort, sortingHub, loadingDock, lastMile,
  satelliteUplink, cellTower, videoCall, mailbox, deskPhone,
  storefront, checkoutLane, groceryAisle, vendingMachines, atmKiosk,
  filmSet, recordingStudio, djBooth, editingSuite, cinemaTheater,
  teamMeeting, classroom, orgChart, supportCenter, keynoteStage,
  bankVault, firewallGateway, accessCheckpoint, encryptionLine, securityOperations, uptimeStatus,
  clockTower, clockwork, orrery, projectTimeline, stationPlatform,
  // Icons
  printer, mapPin, rocket, mug, trash, ...homes, trophy, target, database, folder, envelope, shield, cart, barChart, hourglass, terminal,
];

// Keep established URLs and search terms when a subject moves to a new category.
const matches: Record<string, [Drawing['category'], string?]> = {
  'data-center': ['data','Data hall'], 'gpu-server': ['data','GPU server'],
  'git-graph': ['code','Git graph'], 'ci-pipeline': ['code','CI pipeline'],
  'robotic-arm': ['ai','Robot arm'], 'robot-assistant': ['ai','Support bot'],
  'vision-inspection': ['ai','Object detection'], terminal: ['ai'],
  printer: ['interface'], trash: ['interface'], 'map-pin': ['interface'],
  ...Object.fromEntries(homes.map(d => [d.id, ['interface']])),
  target: ['charts'], 'bar-chart': ['charts','Metrics'], 'pie-chart': ['charts','Pie'],
  'analytics-dashboard': ['charts','Analytics'], 'pricing-page': ['commerce','Pricing'],
  storefront: ['commerce','Store'], 'checkout-lane': ['commerce','Checkout'],
  'warehouse-racking': ['logistics','Warehouse'], 'cell-tower': ['communication','Broadcast tower'],
  envelope: ['communication','Mail'], trophy: ['status'], 'bank-vault': ['status','Vault'],
  'firewall-gateway': ['status','Firewall'],
};

export const library: Drawing[] = [
  ...shapes, ...infrastructure, ...web, ...intelligence,
  ...health,
  ...status,
  ...arrows,
  ...timeDrawings,
  ...media,
  ...peopleDrawings, ...communication,
  ...landscape,
  ...maps,
  ...construction,
  ...industry,
  ...logistics, ambulance,
  ...commerce,
  ...ui, ...charts,
  ...files,
  ...additions,
  ...originals.map(d => {
    const match = matches[d.id];
    if (!match) return d;
    const [category, name = d.name] = match;
    return { ...d, name, category, tags: [...d.tags, d.name, d.category] };
  }),
];

export const byId = (id: string): Drawing | undefined => library.find((d) => d.id === id);
