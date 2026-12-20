export interface Track {
  id: string;
  number: string;
  title: string;
  style: string;
  description: string;
  meta: string;
  durationSec: number;
  src: string;
  waveform: number[];
}

export const TRACKS: Track[] = [
  {
    id: "river-of-roots",
    number: "01",
    title: "River of Roots",
    style: "Beatless Night Ambient",
    description: "Unrushed nocturnal atmosphere woven from singing bowls, quiet water, and glass chimes.",
    meta: "D Dorian · Ambient",
    durationSec: 68,
    src: "/audio/river-of-roots.mp3",
    waveform: [0.452,0.563,0.725,0.854,0.877,0.876,0.862,0.866,0.711,0.826,0.78,0.803,1,0.955,0.948,0.852,0.981,0.794,0.829,0.917,0.978,0.893,0.915,0.913,0.751,0.834,0.78,0.789,0.929,0.946,0.838,0.862,0.919,0.767,0.762,0.798,0.925,0.811,0.887,0.85,0.864,0.863,0.826,0.8,0.807,0.862,0.691,0.786,0.855,0.847,0.787,0.781,0.811,0.607,0.786,0.718,0.798,0.801,0.872,0.791,0.784,0.798,0.504,0.262],
  },
  {
    id: "cedar-nocturne",
    number: "02",
    title: "Cedar Nocturne",
    style: "Soft Psytrance × Classical Piano",
    description: "Five-part nocturnal progression pairing a muted acoustic piano with warm, flowing pulse.",
    meta: "140 BPM · E Minor",
    durationSec: 70,
    src: "/audio/cedar-nocturne.mp3",
    waveform: [0.403,0.722,0.742,0.733,0.716,0.72,0.726,0.762,0.745,0.773,0.767,0.795,0.783,0.785,0.798,0.786,0.784,0.784,0.784,0.751,0.802,0.779,0.837,0.849,0.838,0.876,0.846,0.874,0.818,0.847,0.842,0.858,0.887,0.89,0.912,0.897,0.928,0.895,0.922,0.915,0.963,0.965,0.939,0.937,0.951,0.967,0.927,0.987,0.96,1,0.967,0.962,0.956,0.935,0.948,0.916,0.933,0.931,0.975,0.938,0.971,0.963,0.725,0.364],
  },
  {
    id: "daylight-lines",
    number: "03",
    title: "Daylight Lines",
    style: "Felt Piano Minimalism",
    description: "Bright, unhurried felt piano study built around gentle phrasing and open harmonic space.",
    meta: "88 BPM · A Dorian",
    durationSec: 66,
    src: "/audio/daylight-lines.mp3",
    waveform: [0.473,0.853,0.987,0.966,0.925,0.968,0.912,0.984,0.957,0.865,0.894,0.936,0.891,0.992,0.9,0.99,0.982,0.919,0.949,0.858,0.851,0.933,0.888,0.964,0.977,0.917,0.929,0.959,0.948,1,0.904,0.933,0.899,0.873,0.918,0.901,0.959,0.987,0.908,0.982,0.95,0.939,0.996,0.868,0.974,0.996,0.892,0.968,0.958,0.842,0.952,0.826,0.977,0.892,0.892,0.924,0.981,0.902,0.945,0.911,0.972,0.898,0.674,0.335],
  },
  {
    id: "lantern-over-the-rust-road",
    number: "04",
    title: "Lantern Over the Rust Road",
    style: "Organic Electronica × Soft Psytrance",
    description: "Melodic battle piece blending plucked guzheng-style zither, bowed erhu-style strings, bamboo flute, and gongs over a steady pulse.",
    meta: "125 BPM · E Minor Pentatonic",
    durationSec: 68,
    src: "/audio/lantern-over-the-rust-road.mp3",
    waveform: [0.458,0.769,0.792,0.775,0.82,0.8,0.784,0.801,0.811,0.788,0.777,0.836,0.785,0.865,0.842,1,0.881,0.881,0.867,0.761,0.8,0.782,0.872,0.877,0.856,0.891,0.779,0.779,0.777,0.84,0.937,0.872,0.906,0.822,0.823,0.795,0.803,0.934,0.885,0.909,0.857,0.796,0.853,0.886,0.738,0.522,0.514,0.495,0.519,0.513,0.497,0.513,0.522,0.503,0.502,0.519,0.51,0.51,0.527,0.677,0.606,0.624,0.432,0.228],
  },
  {
    id: "dust-between-the-pylons",
    number: "05",
    title: "Dust Between the Pylons",
    style: "Melodic Skirmish · Bamboo Flute & Organic Groove",
    description: "Calm, flowing battle theme pairing a gentle rolling pulse and woodblocks with a breathy bamboo-flute melody over warm keys.",
    meta: "108 BPM · G Dorian",
    durationSec: 68,
    src: "/audio/dust-between-the-pylons.mp3",
    waveform: [0.419,0.585,0.658,0.711,0.66,0.883,0.884,0.796,0.85,0.838,0.947,0.935,0.878,0.915,0.847,0.795,0.849,0.916,0.83,0.906,0.902,0.974,0.855,0.884,0.971,0.93,0.829,0.861,0.806,0.833,0.864,0.872,0.803,0.795,0.827,0.803,0.829,0.824,0.771,0.964,0.883,0.857,0.884,0.941,1,0.93,0.967,0.885,0.829,0.874,0.91,0.89,0.927,0.927,1,0.846,0.53,0.539,0.533,0.571,0.542,0.52,0.382,0.201],
  },
  {
    id: "cinders-at-the-crossing",
    number: "06",
    title: "Cinders at the Crossing",
    style: "Slow Melodic Battle · Bowed Strings & Gongs",
    description: "Focused, unhurried tension carried by bowed erhu-style strings, plucked zither, subtle gongs, and deep resonant percussion.",
    meta: "96 BPM · C Minor / Phrygian",
    durationSec: 68,
    src: "/audio/cinders-at-the-crossing.mp3",
    waveform: [0.512,0.87,0.971,0.927,0.913,0.959,0.84,0.845,0.953,0.967,0.927,0.909,0.927,0.884,0.927,0.932,0.931,0.957,0.93,0.972,0.924,0.959,0.982,0.953,0.94,0.965,0.962,0.887,0.954,0.908,0.921,0.894,0.827,0.967,0.935,0.989,0.987,0.942,0.97,0.946,0.953,0.979,0.992,0.969,0.773,0.848,0.716,0.832,0.869,0.824,0.803,0.784,0.902,0.933,0.949,0.97,0.957,1,0.992,0.989,0.959,0.96,0.709,0.362],
  },
  {
    id: "rust-road-home",
    number: "07",
    title: "Rust Road Home",
    style: "Post-Apocalyptic Battle · Organic Electronica",
    description: "Determined, dusty pursuit built on metallic percussion, a steady rolling low end, and grounded minor tension.",
    meta: "125 BPM · E Phrygian",
    durationSec: 68,
    src: "/audio/rust-road-home.mp3",
    waveform: [0.499,0.896,0.895,0.926,0.922,0.88,0.842,0.971,0.865,0.891,0.895,0.945,0.905,0.829,0.928,0.871,0.886,0.847,0.905,0.825,0.801,0.903,0.871,0.865,0.8,0.892,0.839,0.945,0.879,1,0.891,0.862,0.868,0.858,0.868,0.896,0.89,0.876,0.873,0.848,0.867,0.873,0.879,0.907,0.87,0.9,0.817,0.888,0.852,0.886,0.903,0.881,0.88,0.812,0.896,0.834,0.967,0.934,0.876,0.628,0.646,0.618,0.488,0.231],
  },
  {
    id: "ashlight-gate",
    number: "08",
    title: "Ashlight Gate",
    style: "Psytrance × Techno",
    description: "Driving, nocturnal rhythm opening into a wide atmospheric breakdown and restrained harmonic release.",
    meta: "140 BPM · F Minor",
    durationSec: 68,
    src: "/audio/ashlight-gate.mp3",
    waveform: [0.499,0.863,0.946,0.942,0.963,0.905,0.964,0.92,0.935,0.914,0.947,0.896,0.934,0.924,0.899,0.891,0.881,0.848,0.843,0.86,0.838,0.872,0.82,0.906,0.883,0.921,0.875,0.907,0.853,0.93,0.913,0.946,0.915,0.934,0.893,0.931,0.7,0.862,0.834,0.83,0.702,0.751,0.614,0.334,0.304,0.297,0.301,0.312,0.296,0.677,0.808,0.751,0.593,0.716,0.616,0.823,1,0.953,0.972,0.922,0.944,0.919,0.687,0.336],
  },
];
