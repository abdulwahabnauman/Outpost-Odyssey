export interface NasaEducationalFact {
  id: string;
  sol: number;
  title: string;
  destination: 'moon' | 'mars' | 'both';
  concept: string;
  flightMission: string;
  details: string;
}

export const NASA_SOL_FACTS: NasaEducationalFact[] = [
  {
    id: 'fact-1',
    sol: 1,
    destination: 'both',
    title: 'Closed-Loop Water Recovery (WPA)',
    concept: 'Environmental Control and Life Support System (ECLSS)',
    flightMission: 'International Space Station (ISS)',
    details:
      'The ISS Water Processor Assembly (WPA) and Urine Processor Assembly (UPA) achieve a 98% water recovery rate using vacuum distillation and catalytic oxidation, recycling astronaut sweat and urine into water cleaner than municipal tap water on Earth.',
  },
  {
    id: 'fact-2',
    sol: 2,
    destination: 'moon',
    title: 'Lunar South Pole Cold Traps & Volatiles',
    concept: 'Permanently Shadowed Regions (PSRs)',
    flightMission: 'NASA LCROSS & Lunar Reconnaissance Orbiter (LRO)',
    details:
      'In deep craters near the Lunar South Pole like Shackleton and Faustini, high crater rims permanently block sunlight. Temperatures drop to -246°C (27 Kelvin), creating cryogenic traps that have preserved billions of tons of water ice for billions of years.',
  },
  {
    id: 'fact-3',
    sol: 3,
    destination: 'mars',
    title: 'In-Situ Oxygen Generation via MOXIE',
    concept: 'Solid Oxide Electrolysis (SOXE)',
    flightMission: 'NASA Mars 2020 Perseverance Rover',
    details:
      'NASA’s MOXIE instrument completed 16 successful runs on Mars, pulling Martian CO₂ from the atmosphere, heating it to 800°C, and electrolyzing it into pure breathable O₂ gas at 12 grams per hour—the same rate as a modest domestic dog breathes.',
  },
  {
    id: 'fact-4',
    sol: 4,
    destination: 'both',
    title: 'Galactic Cosmic Rays vs Solar Particle Events',
    concept: 'Space Radiation Hazards & Magnetospheric Shielding',
    flightMission: 'NASA Van Allen Probes & Curiosity RAD',
    details:
      'Earth’s magnetosphere shields us from radiation. In deep space, astronauts face Galactic Cosmic Rays (high-speed iron/proton nuclei from exploding supernovae) and Solar Particle Events (coronal mass ejections). Polyethylene and water blankets rich in light hydrogen nuclei absorb these particles far better than lead.',
  },
  {
    id: 'fact-5',
    sol: 5,
    destination: 'moon',
    title: 'Lunar Regolith Abrasiveness & Electrostatic Cling',
    concept: 'Planetary Soil Mechanics & Triboelectric Charging',
    flightMission: 'Apollo 17 & Lunar Dust Experiment (LDEX)',
    details:
      'Because the Moon has no wind or water to erode particles, lunar regolith grains are jagged microscopic glass shards. Solar UV radiation knocks electrons loose, charging the dust electrostatically so it clings to spacesuits and seals like velcro.',
  },
  {
    id: 'fact-6',
    sol: 6,
    destination: 'mars',
    title: 'Martian Atmospheric Pressure & Carbon Dioxide',
    concept: 'Atmospheric Physics & Aerobraking Limits',
    flightMission: 'NASA InSight & Mars Curiosity',
    details:
      'Mars has an atmospheric surface pressure of roughly 610 Pascals—less than 1% of Earth’s atmospheric pressure. Liquid water boils spontaneously at human body temperature on Mars (the Armstrong Limit), meaning pressurized habitats and suits are mandatory at all times.',
  },
  {
    id: 'fact-7',
    sol: 7,
    destination: 'both',
    title: 'Aeroponics & Circadian LED Spectrum for Space Crops',
    concept: 'Spaceflight Astrobotany & Plant Physiology',
    flightMission: 'Advanced Plant Habitat (APH) aboard ISS',
    details:
      'NASA experiments with Mizuna mustard and dwarf tomatoes prove that plants do not need soil. Aeroponic misting delivers water and potassium directly to roots, while narrow-band 630 nm red and 460 nm blue LEDs optimize photosynthesis while using 60% less electrical power.',
  },
  {
    id: 'fact-8',
    sol: 8,
    destination: 'both',
    title: 'Deep Space Optical Communications (DSOC)',
    concept: 'Laser Telemetry & Photon Transmission',
    flightMission: 'NASA Psyche Mission',
    details:
      'NASA’s DSOC instrument transmitted a 15-second ultra-high-definition video from a laser transceiver on the Psyche spacecraft 31 million kilometers away back to Palomar Observatory at 267 Mbps—vastly surpassing standard radio frequency telemetry.',
  },
  {
    id: 'fact-9',
    sol: 9,
    destination: 'mars',
    title: 'Martian Diurnal Thermal Cycles',
    concept: 'Planetary Thermodynamics & Radiative Cooling',
    flightMission: 'Mars Science Laboratory (MSL)',
    details:
      'Due to Mars’ thin atmosphere and lack of oceans, daily temperature swings are severe: afternoon temperatures at the equator can reach a mild 20°C, but plunge to -125°C at night, imposing severe thermal contraction stress on habitat gaskets and power storage cells.',
  },
  {
    id: 'fact-10',
    sol: 10,
    destination: 'moon',
    title: 'Lunar Night Duration & Fission Power Need',
    concept: 'Orbital Periodicity & Energy Storage Systems',
    flightMission: 'NASA Fission Surface Power Project',
    details:
      'A single lunar day lasts 29.5 Earth days, meaning solar-powered habitats face 14 continuous Earth days of total darkness and sub-zero cold (-130°C). Fission Surface Power (FSP) nuclear reactors (40 kWe) are being developed by NASA to provide steady baseload electricity during the long lunar night.',
  },
];

export function getNasaSolFact(sol: number, destination: 'moon' | 'mars'): NasaEducationalFact {
  const matches = NASA_SOL_FACTS.filter(
    (f) => f.destination === destination || f.destination === 'both'
  );
  const index = (sol - 1) % matches.length;
  return matches[index] || NASA_SOL_FACTS[0];
}

