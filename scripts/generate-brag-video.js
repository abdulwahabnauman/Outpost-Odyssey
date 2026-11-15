const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUTPUT_DIR = path.join(__dirname, '..', 'brag-output');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('--- Outpost Odyssey /brag Video Generation Engine ---');

// Define 5 key scene frames as high-res SVGs
const scenes = [
  {
    id: 1,
    duration: 5,
    title: 'HUMANITY\'S NEXT GIANT LEAP',
    subtitle: 'Begins with an Engineering Survival Crisis',
    accent: '#38bdf8',
    bg1: '#02040a',
    bg2: '#0b1324',
    badge: 'NASA SPACE APPS CHALLENGE 2026',
    detail: 'Destination: Moon & Mars • Target: Artemis Base Alpha • Sol 1',
    icon: 'ROCKET'
  },
  {
    id: 2,
    duration: 6,
    title: 'CLOSED-LOOP LIFE SUPPORT',
    subtitle: 'Every Breath Consumes Power. Every Drop Recycled.',
    accent: '#34d399',
    bg1: '#041410',
    bg2: '#06261f',
    badge: 'ECLSS SIMULATION ENGINE',
    detail: 'OXYGEN 98% [NOMINAL] • WATER RECYCLING 95% • POWER GRID 85 kW',
    icon: 'ACTIVITY'
  },
  {
    id: 3,
    duration: 6,
    title: 'CRITICAL SPACE WEATHER ALERTS',
    subtitle: 'Real NASA DONKI Telemetry • Coronal Mass Ejections & Dust Storms',
    accent: '#f97316',
    bg1: '#1c0803',
    bg2: '#381206',
    badge: 'SPACE WEATHER DATABASE (DONKI)',
    detail: 'CME SHOCKWAVE DETECTED: 1,420 km/s • EMERGENCY REGOLITH SHIELDS ACTIVE',
    icon: 'ALERT'
  },
  {
    id: 4,
    duration: 6,
    title: 'AUTONOMOUS ROVER EXPEDITIONS',
    subtitle: 'VIPER & Perseverance Surface Sampling • NASA OSDR Astrobiology',
    accent: '#a855f7',
    bg1: '#140522',
    bg2: '#250b3d',
    badge: 'ASTROBIOLOGY & GENELAB DATA',
    detail: 'SHACKLETON VOLATILE WATER ICE • MOXIE O2 ELECTROLYSIS • DSOC LASER COMMS',
    icon: 'DISCOVERY'
  },
  {
    id: 5,
    duration: 7,
    title: 'OUTPOST ODYSSEY',
    subtitle: 'Your Mission. Your Choices. Their Survival.',
    accent: '#38bdf8',
    bg1: '#030712',
    bg2: '#0c1a36',
    badge: 'PLAYABLE IN ANY BROWSER • FREE & OPEN-SOURCE',
    detail: 'Full Campaign • Free Play Sandbox • Crisis Challenges • Junior Astronaut Trainer',
    icon: 'VICTORY'
  }
];

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
    }
  });
}

// Generate an SVG for each scene
scenes.forEach((s) => {
  const svgPath = path.join(OUTPUT_DIR, `scene_${s.id}.svg`);
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg_${s.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${s.bg1}"/>
      <stop offset="100%" stop-color="${s.bg2}"/>
    </linearGradient>
    <radialGradient id="glow_${s.id}" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="${s.accent}" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="${s.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Deep Space Canvas -->
  <rect width="1920" height="1080" fill="url(#bg_${s.id})"/>
  <rect width="1920" height="1080" fill="url(#glow_${s.id})"/>

  <!-- Star Grid -->
  <g fill="#ffffff" opacity="0.6">
    <circle cx="200" cy="150" r="2"/>
    <circle cx="500" cy="220" r="1.5"/>
    <circle cx="850" cy="180" r="2.5"/>
    <circle cx="1200" cy="120" r="1.5"/>
    <circle cx="1600" cy="260" r="2"/>
    <circle cx="350" cy="750" r="2"/>
    <circle cx="700" cy="850" r="1.5"/>
    <circle cx="1100" cy="780" r="2.5"/>
    <circle cx="1450" cy="880" r="2"/>
    <circle cx="1750" cy="720" r="1.5"/>
    <circle cx="960" cy="540" r="1.5"/>
    <circle cx="150" cy="500" r="2"/>
    <circle cx="1800" cy="480" r="2.5"/>
  </g>

  <!-- Aerospace HUD Corner Brackets -->
  <g stroke="${s.accent}" stroke-width="2" fill="none" opacity="0.7">
    <path d="M 60 120 L 60 60 L 120 60"/>
    <path d="M 1860 120 L 1860 60 L 1800 60"/>
    <path d="M 60 960 L 60 1020 L 120 1020"/>
    <path d="M 1860 960 L 1860 1020 L 1800 1020"/>
  </g>

  <!-- Header Category Badge -->
  <g transform="translate(960, 220)">
    <rect x="-240" y="-24" width="480" height="48" rx="24" fill="${s.accent}" fill-opacity="0.15" stroke="${s.accent}" stroke-width="1.5"/>
    <text x="0" y="7" text-anchor="middle" fill="${s.accent}" font-family="monospace, sans-serif" font-size="16" font-weight="bold" letter-spacing="3">${escapeXml(s.badge)}</text>
  </g>

  <!-- Main Hero Title -->
  <text x="960" y="440" text-anchor="middle" fill="#ffffff" font-family="'Space Grotesk', system-ui, sans-serif" font-size="64" font-weight="900" letter-spacing="1">
    ${escapeXml(s.title)}
  </text>

  <!-- Subtitle -->
  <text x="960" y="520" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="500" letter-spacing="0.5">
    ${escapeXml(s.subtitle)}
  </text>

  <!-- Central Telemetry Card -->
  <g transform="translate(960, 680)">
    <rect x="-450" y="-45" width="900" height="90" rx="20" fill="#000000" fill-opacity="0.6" stroke="#334155" stroke-width="1.5"/>
    <circle cx="-400" cy="0" r="8" fill="${s.accent}"/>
    <text x="0" y="7" text-anchor="middle" fill="${s.accent}" font-family="monospace, sans-serif" font-size="18" font-weight="bold" letter-spacing="2">
      ${escapeXml(s.detail)}
    </text>
  </g>

  <!-- Footer Telemetry Strip -->
  <g transform="translate(960, 980)">
    <line x1="-800" y1="0" x2="800" y2="0" stroke="#1e293b" stroke-width="1"/>
    <text x="-750" y="-12" fill="#64748b" font-family="monospace, sans-serif" font-size="13">OUTPOST ODYSSEY // MISSION SIMULATOR</text>
    <text x="750" y="-12" text-anchor="end" fill="#64748b" font-family="monospace, sans-serif" font-size="13">ORBITAL FLIGHT TELEMETRY V1.0</text>
  </g>
</svg>`;
  fs.writeFileSync(svgPath, svgContent);
});

console.log('✓ Generated 5 scene SVGs in brag-output/');

// Render SVGs to PNGs using FFmpeg or direct image rendering
console.log('Converting scene frames...');
scenes.forEach((s) => {
  const svg = path.join(OUTPUT_DIR, `scene_${s.id}.svg`);
  const png = path.join(OUTPUT_DIR, `scene_${s.id}.png`);
  execSync(`ffmpeg -y -i "${svg}" -frames:v 1 "${png}"`, { stdio: 'ignore' });
});
console.log('✓ Converted scenes to 1080p PNG slides.');

// Build video segments and concatenate them
const segmentFiles = [];
scenes.forEach((s) => {
  const png = path.join(OUTPUT_DIR, `scene_${s.id}.png`);
  const seg = path.join(OUTPUT_DIR, `seg_${s.id}.mp4`);
  segmentFiles.push(seg);

  // Zoompan gentle motion filter for cinematic feel
  const cmd = `ffmpeg -y -loop 1 -t ${s.duration} -i "${png}" -vf "zoompan=z='min(zoom+0.0006,1.06)':d=${s.duration * 30}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080,format=yuv420p" -c:v libx264 -preset fast -crf 18 -r 30 "${seg}"`;
  execSync(cmd, { stdio: 'ignore' });
});
console.log('✓ Rendered 5 video segments with cinematic motion zoom.');

// Create concat list file
const listPath = path.join(OUTPUT_DIR, 'concat_list.txt');
const listContent = segmentFiles.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n');
fs.writeFileSync(listPath, listContent);

// Concatenate video track
const rawVideoPath = path.join(OUTPUT_DIR, 'raw_video.mp4');
execSync(`ffmpeg -y -f concat -safe 0 -i "${listPath}" -c copy "${rawVideoPath}"`, { stdio: 'ignore' });
console.log('✓ Concatenated video track (30.0s).');

// Synthesize cinematic 30s aerospace audio track:
// 1) 55 Hz deep space drone
// 2) Intro Quindar beep (2525 Hz) at 0.5s
// 3) Mid-video alert tone (880 Hz alternating) at 12s
// 4) Discovery chime at 18s
// 5) Outro triumphal harmonic tone at 24s
const audioPath = path.join(OUTPUT_DIR, 'synth_audio.wav');
const audioCmd = `ffmpeg -y -f lavfi -i "sine=frequency=55:duration=30" ` +
  `-f lavfi -i "sine=frequency=2525:duration=0.2" ` +
  `-f lavfi -i "sine=frequency=880:duration=1.5" ` +
  `-f lavfi -i "sine=frequency=1320:duration=0.4" ` +
  `-f lavfi -i "sine=frequency=440:duration=5" ` +
  `-filter_complex "` +
  `[0:a]volume=0.3[drone]; ` +
  `[1:a]adelay=500|500,volume=0.25[quindar]; ` +
  `[2:a]adelay=11500|11500,volume=0.2[alert]; ` +
  `[3:a]adelay=17500|17500,volume=0.25[chime]; ` +
  `[4:a]adelay=23500|23500,volume=0.35[outro]; ` +
  `[drone][quindar][alert][chime][outro]amix=inputs=5:duration=first[aout]" ` +
  `-map "[aout]" "${audioPath}"`;

execSync(audioCmd, { stdio: 'ignore' });
console.log('✓ Synthesized 30s aerospace audio track.');

// Merge final video with audio to brag.mp4
const finalVideoPath = path.join(OUTPUT_DIR, 'brag.mp4');
execSync(`ffmpeg -y -i "${rawVideoPath}" -i "${audioPath}" -c:v copy -c:a aac -b:a 192k -shortest "${finalVideoPath}"`, { stdio: 'ignore' });
console.log(`✓ Final video created: ${finalVideoPath}`);

// Extract poster frame (at 4.0s)
const posterPath = path.join(OUTPUT_DIR, 'brag.jpg');
execSync(`ffmpeg -y -ss 00:00:04.000 -i "${finalVideoPath}" -vframes 1 -q:v 2 "${posterPath}"`, { stdio: 'ignore' });
console.log(`✓ Poster frame saved: ${posterPath}`);

// Cleanup temporary segments
segmentFiles.forEach((f) => { try { fs.unlinkSync(f); } catch {} });
try { fs.unlinkSync(rawVideoPath); } catch {}
try { fs.unlinkSync(audioPath); } catch {}
try { fs.unlinkSync(listPath); } catch {}

console.log('--- Brag Video Pipeline Complete! ---');

