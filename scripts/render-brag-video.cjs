const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUTPUT_DIR = path.join(__dirname, '..', 'brag-output');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('=== Compiling Frame-Accurate 30-Second Brag Video for Outpost Odyssey ===');

const fontPath = 'font.ttf';
if (!fs.existsSync(fontPath)) {
  fs.copyFileSync('C:\\Windows\\Fonts\\arial.ttf', fontPath);
}

// Exactly 5 scenes @ 6.0s each = 30.00 seconds
const scenes = [
  {
    id: 1,
    duration: 6,
    bg: '#020617',
    badge: 'NASA SPACE APPS CHALLENGE 2026',
    title: 'OUTPOST ODYSSEY',
    subtitle: 'Humanity Next Giant Leap Begins with a Crisis',
    detail: 'TARGET - ARTEMIS BASE ALPHA (MOON) & ARES PRIME (MARS)',
    accent: '#38bdf8'
  },
  {
    id: 2,
    duration: 6,
    bg: '#021610',
    badge: 'CLOSED-LOOP LIFE SUPPORT (ECLSS)',
    title: 'BALANCED POWER & OXYGEN',
    subtitle: 'Every Breath Consumes Electricity. Every Drop Recycled.',
    detail: 'OXYGEN 98% (NOMINAL) • WATER 95% • POWER GRID 85 kW',
    accent: '#34d399'
  },
  {
    id: 3,
    duration: 6,
    bg: '#1c0702',
    badge: 'REAL NASA DONKI SPACE WEATHER',
    title: 'CORONAL MASS EJECTIONS',
    subtitle: 'Severe Solar Flares & Martian Dust Storms',
    detail: 'CME SHOCKWAVE - 1420 km/s • ACTIVE REGOLITH COUNTERMEASURES',
    accent: '#f97316'
  },
  {
    id: 4,
    duration: 6,
    bg: '#140522',
    badge: 'NASA OSDR ASTROBIOLOGY RESEARCH',
    title: 'SURFACE ROVER EXPEDITIONS',
    subtitle: 'Deploy VIPER & Perseverance • Autonomous Field Sampling',
    detail: 'SHACKLETON VOLATILE WATER ICE • MOXIE O2 ELECTROLYSIS',
    accent: '#a855f7'
  },
  {
    id: 5,
    duration: 6,
    bg: '#030c22',
    badge: 'PLAYABLE IN ANY BROWSER • FREE & OPEN SOURCE',
    title: 'TAKE COMMAND TODAY',
    subtitle: 'Your Mission. Your Choices. Their Survival.',
    detail: '6 CAMPAIGN MISSIONS • CRISIS CHALLENGES • JUNIOR ASTRONAUT TRAINER',
    accent: '#38bdf8'
  }
];

const segmentPaths = [];

scenes.forEach((s) => {
  const segPath = path.join(OUTPUT_DIR, `seg_${s.id}.mp4`);
  segmentPaths.push(segPath);

  const filter = [
    `color=c=${s.bg}:s=1920x1080:d=${s.duration}:r=30`,
    // Top badge box
    `drawbox=x=(w-600)/2:y=180:w=600:h=46:color=${s.accent}@0.2:t=fill`,
    `drawbox=x=(w-600)/2:y=180:w=600:h=46:color=${s.accent}:t=2`,
    `drawtext=fontfile=${fontPath}:text='${s.badge}':fontcolor=${s.accent}:fontsize=18:x=(w-text_w)/2:y=194`,
    // Main Title
    `drawtext=fontfile=${fontPath}:text='${s.title}':fontcolor=white:fontsize=70:x=(w-text_w)/2:y=400`,
    // Subtitle
    `drawtext=fontfile=${fontPath}:text='${s.subtitle}':fontcolor=#94a3b8:fontsize=32:x=(w-text_w)/2:y=500`,
    // Central Telemetry pill
    `drawbox=x=(w-960)/2:y=650:w=960:h=70:color=black@0.6:t=fill`,
    `drawbox=x=(w-960)/2:y=650:w=960:h=70:color=#334155:t=1.5`,
    `drawtext=fontfile=${fontPath}:text='${s.detail}':fontcolor=${s.accent}:fontsize=20:x=(w-text_w)/2:y=674`,
    // Footer telemetry line
    `drawbox=x=160:y=960:w=1600:h=1:color=#1e293b:t=fill`,
    `drawtext=fontfile=${fontPath}:text='OUTPOST ODYSSEY // MISSION SIMULATOR':fontcolor=#64748b:fontsize=15:x=160:y=975`,
    `drawtext=fontfile=${fontPath}:text='ORBITAL FLIGHT TELEMETRY V1.0':fontcolor=#64748b:fontsize=15:x=w-text_w-160:y=975`,
    `format=yuv420p`
  ].join(',');

  const cmd = `ffmpeg -y -f lavfi -i "${filter}" -t ${s.duration} -c:v libx264 -preset fast -crf 18 -r 30 "${segPath}"`;
  execSync(cmd, { stdio: 'ignore' });
  console.log(`✓ Generated Scene ${s.id} (${s.duration}s)`);
});

// Write concat list file
const listPath = path.join(OUTPUT_DIR, 'concat_list.txt');
const listContent = segmentPaths.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n');
fs.writeFileSync(listPath, listContent);

// Concatenate using FFmpeg concat demuxer
const rawVideoPath = path.join(OUTPUT_DIR, 'raw_video.mp4');
execSync(`ffmpeg -y -f concat -safe 0 -i "${listPath}" -c copy "${rawVideoPath}"`, { stdio: 'ignore' });
console.log('✓ Concatenated video track (exact 30.00s).');

// Synthesize 30s multi-track space audio:
const audioPath = path.join(OUTPUT_DIR, 'synth_audio.wav');
const audioCmd = `ffmpeg -y ` +
  `-f lavfi -i "sine=frequency=55:duration=30" ` +
  `-f lavfi -i "sine=frequency=2525:duration=0.25" ` +
  `-f lavfi -i "sine=frequency=880:duration=1.8" ` +
  `-f lavfi -i "sine=frequency=1320:duration=0.6" ` +
  `-f lavfi -i "sine=frequency=554:duration=5.5" ` +
  `-filter_complex "` +
  `[0:a]volume=0.35[drone]; ` +
  `[1:a]adelay=500|500,volume=0.25[quindar]; ` +
  `[2:a]adelay=11500|11500,volume=0.25[alert]; ` +
  `[3:a]adelay=17500|17500,volume=0.3[chime]; ` +
  `[4:a]adelay=23500|23500,volume=0.35[outro]; ` +
  `[drone][quindar][alert][chime][outro]amix=inputs=5:duration=first[aout]" ` +
  `-map "[aout]" "${audioPath}"`;

execSync(audioCmd, { stdio: 'ignore' });
console.log('✓ Synthesized 30s broadcast-quality audio track.');

// Final mux to brag.mp4
const finalVideoPath = path.join(OUTPUT_DIR, 'brag.mp4');
execSync(`ffmpeg -y -i "${rawVideoPath}" -i "${audioPath}" -c:v copy -c:a aac -b:a 192k -t 30 "${finalVideoPath}"`, { stdio: 'ignore' });
console.log(`✓ Final Video Rendered: ${finalVideoPath}`);

// Extract poster frame (at 3.0s)
const posterPath = path.join(OUTPUT_DIR, 'brag.jpg');
execSync(`ffmpeg -y -ss 00:00:03.000 -i "${finalVideoPath}" -vframes 1 -q:v 2 "${posterPath}"`, { stdio: 'ignore' });
console.log(`✓ Poster Frame Created: ${posterPath}`);

// Cleanup temporary segments
segmentPaths.forEach((p) => { try { fs.unlinkSync(p); } catch {} });
try { fs.unlinkSync(rawVideoPath); } catch {}
try { fs.unlinkSync(audioPath); } catch {}

console.log('=== Brag Video Pipeline Finished Successfully! ===');
