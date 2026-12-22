import test from 'node:test';
import assert from 'node:assert/strict';
import { byId, library, render, toTsx, componentName } from '../../kit/dist/index.js';

// Public slugs are the contract. Additional drawings can coexist with this collection.
const collection = {
  shapes: {
    scene: `layers blocks cards grid layers-anatomy blocks-anatomy cards-anatomy grid-anatomy`,
    icon: `cube stack plane steps disc cluster cubes`,
  },
  data: {
    scene: `scene-cloud-storage scene-cloud blade-server-rack data-center gpu-server scene-satellite
      scene-wi-fi-router scene-database-tiers scene-database-shards server-rack scene-event-stream
      scene-chip-package data-pipeline scene-silicon-wafer scene-data-sync scene-backups
      scene-planetary-rover cloud-anatomy`,
    icon: `database server container deploy api network queue chip`,
  },
  code: {
    scene: `scene-agents-platform scene-browser scene-rocket scene-agents scene-webhook scene-edge-network
      git-graph scene-load-balancer scene-integrations scene-api-connection scene-api-link
      scene-gradual-rollout ci-pipeline browser-anatomy`,
    icon: `code branch browser globe puzzle plug flask`,
  },
  ai: {
    scene: `robotic-arm robot-assistant scene-delivery-robot scene-robot-vacuum scene-robot-dog
      scene-image-generation scene-code-completion scene-transcription scene-humanoid-robot
      scene-warehouse-robot neural-network scene-document-parsing scene-vector-search scene-attention
      scene-redaction vision-inspection scene-obstacle-avoidance scene-missing-item-check scene-3d-scanning
      scene-dimensioning`,
    icon: `sparkles robot gpu microphone thought-bubble eye agent-cursor ai-chat terminal ai-pen send ai-image
      ai-search smart-speaker drone robotic-arm-icon chatbot`,
  },
  files: {
    scene: `scene-folders scene-crate scene-open-book scene-index-cards scene-school-desk scene-certificate
      scene-contract scene-filing-cabinet scene-typewriter scene-paper-shredder scene-desk-lamp
      scene-workspace scene-drop-zone scene-floppy-disks crate-anatomy`,
    icon: `file files crate books graduation-cap clipboard`,
  },
  interface: {
    scene: `scene-layout scene-panel kanban-board settings-panel devices scene-smartwatch
      scene-mechanical-keyboard scene-design-layers scene-exploded-phone scene-retro-computer
      scene-checkbox-and-radio scene-onboarding scene-search-results scene-command-menu scene-feature-voting
      kanban-anatomy panel-anatomy settings-anatomy layout-anatomy devices-anatomy`,
    icon: `panel cursor toggle home home-plus home-minus home-check home-x home-exclamation home-question
      home-slash search letter-a gear trash map-pin desktop-computer tablet printer palette swatch-book`,
  },
  charts: {
    scene: `scene-growth pie-chart scene-balance-scale scene-seismograph analytics-dashboard scene-surface-chart
      conversion-funnel scene-analytics-stack scene-performance scene-a-b-test growth-anatomy pie-anatomy`,
    icon: `pie bar-chart target funnel gauge magnet knight`,
  },
  commerce: {
    scene: `scene-commerce storefront scene-briefcase scene-bag scene-truck scene-food-truck scene-refund
      scene-invoices scene-cash-drawer scene-ice-cream-cart scene-espresso-machine atm-kiosk
      scene-food-market-stall scene-label-printer scene-room scene-add-to-cart scene-payments
      scene-card-payment pricing-page checkout-lane scene-usage-meter truck-anatomy food-truck-anatomy
      briefcase-anatomy store-anatomy bag-anatomy`,
    icon: `bag coupon gift tag package credit-card tumbler camp-mug mug cutting-board t-shirt hoodie planter
      vanity tea-tin tea-pouch diamond building coins cash receipt card-terminal safe bank basket percent
      piggy-bank`,
  },
  logistics: {
    scene: `scene-semi-truck scene-forklift loading-dock scene-airplane scene-school-bus scene-tanker-truck
      scene-container-ship scene-receiving scene-belt-loader scene-catering-truck scene-telehandler
      warehouse-racking scene-customs-gate scene-ev-platform scene-wall-charger scene-charge-station
      scene-electric-truck scene-parcel-locker scene-steam-locomotive scene-hand-truck scene-route-planning
      scene-dispatch-desk scene-driver-app scene-load-board scene-dispatch-agent scene-compass scene-radar
      scene-gas-station scene-cable-car scene-shipping-labels`,
    icon: `pallet pallet-load egg-carton`,
  },
  industry: {
    scene: `scene-conveyor-belt scene-filling-machine bottling-line scene-robot-joint scene-parts-case
      scene-factory scene-solar-panel wind-turbine scene-power-pylon scene-battery-pair scene-garage-wall
      scene-solar-home scene-3d-printer scene-wrench scene-aa-charger scene-automation scene-oil-pumpjack`,
    icon: `bottle bottle-crate transformer chiller stack-light electric-motor toolbox test-tubes drums
      battery-container gearbox`,
  },
  construction: {
    scene: `scene-excavator scene-bulldozer scene-road-roller scene-tower-crane scene-scaffolding scene-high-rise
      scene-steel-frame scene-timber-frame scene-foundation scene-portal-shed`,
  },
  maps: {
    scene: `scene-ferris-wheel scene-telescope scene-park scene-city-map scene-map-app scene-geofence
      scene-delivery-route scene-my-location scene-signpost scene-map-layers`,
  },
  farm: {
    scene: `scene-tree scene-combine-harvester scene-barn scene-grain-silos scene-water-tower scene-greenhouse
      scene-vertical-farm scene-centre-pivot scene-beehive scene-chicken-coop`,
  },
  military: {
    scene: `scene-stealth-bomber`,
  },
  christmas: {
    scene: `scene-christmas-tree scene-fireplace scene-sleigh scene-christmas-cart`,
  },
  communication: {
    scene: `scene-mail scene-inbox scene-inbox-empty scene-letter-tray scene-conversation mailbox scene-billboard
      cell-tower scene-translation mail-anatomy`,
    icon: `envelope chat phone bell bell-plus bell-minus bell-check bell-x bell-exclamation bell-question
      bell-slash megaphone`,
  },
  media: {
    scene: `scene-clapperboard scene-record-player scene-headphones scene-vr-set scene-film-camera
      scene-film-projector scene-camera-lens scene-random-generator`,
    icon: `play image camera sound`,
  },
  time: {
    scene: `scene-desk-calendar scene-tent scene-seat-picker scene-booking scene-holiday scene-suitcase`,
    icon: `calendar clock hourglass`,
  },
  status: {
    scene: `scene-lock scene-lighthouse scene-security-camera scene-velvet-rope scene-authentication
      firewall-gateway bank-vault scene-identity-check lock-anatomy`,
    icon: `check star bolt shield lock heart key lightbulb wet-floor-sign traffic-cone trophy flag battery sprout`,
  },
  arrows: {
    icon: `arrow-up arrow-up-right arrow-down-right arrow-down arrow-down-left arrow-up-left arrows-down-right
      arrows-down-left sync`,
  },
  people: {
    scene: `scene-time-clock scene-ballot-box scene-user-management scene-collaboration`,
    icon: `user user-plus user-minus user-check user-x user-exclamation user-question user-slash user-circle
      user-square hand users`,
  },
  health: {
    scene: `scene-hospital-bed scene-ambulance scene-hospital scene-mri-scanner scene-microscope scene-syringe
      scene-pill-bottle scene-first-aid-kit scene-stethoscope scene-iv-drip scene-patient-monitor scene-dna
      scene-lifeguard-tower scene-lifebuoy`,
    icon: `pharmacy-bag`,
  },
};

test('all 435 subjects retain their deep links, category and size class', () => {
  const seen = new Set();
  const count = { icon: 0, scene: 0 };
  for (const [category, groups] of Object.entries(collection)) {
    for (const [kind, slugs] of Object.entries(groups)) {
      for (const id of slugs.split(/\s+/)) {
        const d = byId(id);
        assert.ok(d, id);
        assert.equal(d.category, category, id);
        assert.equal(d.kind, kind, id);
        assert.ok(!seen.has(id), id);
        seen.add(id);
        count[kind]++;
        if (id.endsWith('-anatomy')) {
          assert.match(d.name, /, Anatomy$/);
          assert.ok(render(d).plinth, id);
        }
      }
    }
  }
  assert.equal(Object.keys(collection).length, 22);
  assert.deepEqual(count, { icon: 169, scene: 266 });
});

test('each drawing has distinct artwork, a moving preview and a static gallery component', () => {
  const stills = new Map();
  const names = new Set();
  for (const d of library) {
    const name = componentName(d.id);
    assert.match(name, /^[A-Z]/);
    assert.ok(!names.has(name), name);
    names.add(name);
    const rest = render(d, { id: 'test', plinth: false });
    assert.ok(!stills.has(rest.body), d.id + ' duplicates ' + stills.get(rest.body));
    stills.set(rest.body, d.id);
    assert.ok(d.motion?.tracks.length, d.id);
    for (const track of d.motion.tracks) assert.ok(d.parts.some(p => p.group === track.group), d.id);
    assert.ok([.25, .5, .75].some(phase => render(d, { id: 'test', plinth: false, phase }).body !== rest.body), d.id);
    assert.doesNotMatch(toTsx(d, { staticOnly: true }), /@keyframes|iso-f\d|animate\?|data-animate/);
  }
});

test('named arrows preserve their projected direction across poses and facings', () => {
  for (const d of library.filter(d => d.category === 'arrows' && d.name.startsWith('Arrow'))) {
    for (const phase of [undefined, .5]) {
      const expected = render(d, { phase }).body;
      for (const pose of ['standing', 'lying']) for (const facing of ['left', 'right']) {
        assert.ok(render(d, { facing, pose, phase }).body === expected, d.id);
      }
    }
  }
});
