/**
 * Centralized Portfolio Data for Yash Mudgal
 * ---------------------------------------------------------------------------
 * Swap `previewVideoUrl`, `fullVideoUrl`, or `posterUrl` with your own
 * YouTube embed URLs, Vimeo embed URLs, or direct MP4 links in seconds.
 */

export type ProjectCategory =
  | 'All'
  | 'Motion Graphics & VFX'
  | '3D & Intros'
  | 'Narrative & Trailers'
  | 'Short-Form Reels';

export type AspectRatioType = '16:9' | '9:16' | '4:3';

export type AccentTone = 'lime' | 'violet' | 'coral';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  aspectRatio: AspectRatioType;
  formatLabel: string;
  resolution: string;
  fps: string;
  runtime: string;
  year: string;
  role: string;
  software: string[];
  accent: AccentTone;
  tagline: string;
  /**
   * Direct MP4 URL for hover/card preview (leave empty to use animated studio poster).
   */
  previewVideoUrl?: string;
  /**
   * Full video URL for the Case Study Lightbox (supports YouTube, Vimeo, or MP4).
   * Example YouTube: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
   * Example MP4: "https://cdn.example.com/your-edit.mp4"
   */
  fullVideoUrl?: string;
  posterGradient: string;
  breakdown: {
    pacing: string;
    transitions: string;
    color: string;
    audio: string;
  };
  deliverables: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'Creative' | 'Engineering' | 'Education';
  summary: string;
  highlights: string[];
}

export interface ToolItem {
  name: string;
  category: string;
  role: string;
  tags: string[];
  accent: AccentTone;
}

export const SITE_CONFIG = {
  name: 'YASH MUDGAL',
  title: 'Video Editor & Motion Graphics Designer',
  location: 'New Delhi, India',
  availability: 'AVAILABLE FOR PROJECTS',
  eyebrow: 'VIDEO EDITOR & MOTION DESIGNER • NEW DELHI / REMOTE',
  headlineLines: [
    'Cutting rhythm,',
    'motion & story',
    'that holds attention.',
  ],
  showreel: {
    title: 'SCI-FI MOVIE TRAILER',
    duration: '01:00',
    specBadge: '4K • 24/30/60 FPS',
    /**
     * Swap these URLs with your real showreel MP4 or YouTube/Vimeo embed URL.
     * Leave `previewMp4` empty to display the interactive studio preview canvas.
     */
    previewMp4:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/movietitle.mp4',
    fullReelUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/movietitle.mp4',
  },
  stats: [
    { label: 'FREELANCE EDITOR', value: '2025–PRESENT' },
    { label: 'EDITING & VFX TOOLS', value: '4+' },
    { label: 'NARRATIVE & SHORT-FORM', value: '4:3 & 9:16' },
    { label: 'GLOBAL DELIVERY', value: 'REMOTE' },
  ],
  contact: {
    email: 'yashmudgal390@gmail.com',
    phone: '+91 98713 06150',
    phoneRaw: '+919871306150',
    github: 'https://github.com/yashmudgal390',
    githubHandle: 'github.com/yashmudgal390',
    linkedin: 'https://www.linkedin.com/in/yash-mudgal-86a99234a',
    linkedinHandle: 'yash-mudgal-86a99234a',
    twitter: 'https://x.com/yash_mudga61245',
    twitterHandle: '@yash_mudga61245',
  },
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Motion Graphics & VFX',
  '3D & Intros',
  'Narrative & Trailers',
  'Short-Form Reels',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ray-effect-study',
    index: '01',
    title: 'Ray Effect Study',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects 2026',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'VFX',
    year: '2026',
    role: 'VFX & Motion Designer',
    software: ['After Effects 2026'],
    accent: 'lime',
    tagline:
      'Volumetric light-ray compositing and glow study crafted for high-contrast atmospheric depth.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312512/ray.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312512/ray.mp4',
    posterGradient:
      'radial-gradient(circle at 70% 20%, rgba(217,249,157,0.22), transparent 50%), linear-gradient(160deg, #131611 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Smooth, deliberate motion ramp allowing light shafts to sweep across the frame.',
      transitions: 'Additive glow blooms and optical exposure shifts drive scene energy.',
      color: 'High-contrast obsidian blacks with crisp electric highlight roll-off.',
      audio: 'Subtle ambient sweep synced to peak volumetric intensity.',
    },
    deliverables: ['VFX Study', 'Light-Ray Composite', 'Master Export'],
  },
  {
    id: 'tunnel-effect-sequence',
    index: '02',
    title: 'Tunnel Effect Sequence',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects 2026 • 4K 24fps',
    resolution: '3840×2160',
    fps: '24 FPS',
    runtime: '4K',
    year: '2026',
    role: 'Motion & VFX Artist',
    software: ['After Effects 2026'],
    accent: 'violet',
    tagline:
      'Ultra-HD 4K tunnel distortion sequence built for hypnotic depth and seamless visual momentum.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312428/6324858-uhd_3840_2160_24fps.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312428/6324858-uhd_3840_2160_24fps.mp4',
    posterGradient:
      'radial-gradient(circle at 30% 25%, rgba(167,139,250,0.25), transparent 55%), linear-gradient(145deg, #15151b 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Steady forward camera velocity locking viewer gaze straight down the center axis.',
      transitions: 'Radial warp blurs and layered depth displacement.',
      color: 'Deep shadow density preserving crisp geometric edges in 4K UHD.',
      audio: 'Designed to pair with low-end risers and atmospheric sub drones.',
    },
    deliverables: ['4K UHD Master', '24fps Sequence', 'VFX Compositing'],
  },
  {
    id: 'saas-product-promo',
    index: '03',
    title: 'SaaS Product Promo',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects • Premiere Pro',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'PROMO',
    year: '2026',
    role: 'Motion Designer & Editor',
    software: ['After Effects', 'Premiere Pro'],
    accent: 'lime',
    tagline:
      'Clean UI choreography and product storytelling engineered for modern SaaS launches and landing pages.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312287/saas.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312287/saas.mp4',
    posterGradient:
      'radial-gradient(circle at 80% 30%, rgba(163,230,53,0.2), transparent 50%), linear-gradient(140deg, #131516 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Snappy feature reveals timed to clear visual hierarchy and effortless scannability.',
      transitions: 'Smooth bezier UI card morphs, ease-outs, and camera push-ins.',
      color: 'Crisp dark editorial contrast with balanced brand accent pops.',
      audio: 'Tactile UI clicks, whooshes, and upbeat electronic pulse.',
    },
    deliverables: ['Product Promo', 'UI Motion', 'Sound Design'],
  },
  {
    id: 'kinetic-text-loop',
    index: '04',
    title: 'Kinetic Text Loop',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'LOOP',
    year: '2026',
    role: 'Motion Graphics Designer',
    software: ['After Effects'],
    accent: 'coral',
    tagline:
      'Seamless typographic motion loop driven by tight easing graphs and rhythmic repetition.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312283/Comp_2.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312283/Comp_2.mp4',
    posterGradient:
      'radial-gradient(circle at 25% 75%, rgba(251,113,133,0.22), transparent 52%), linear-gradient(160deg, #191215 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Continuous cyclical momentum engineered with zero visible seam on loop.',
      transitions: 'Scale, position, and tracking animators driven by custom velocity curves.',
      color: 'High-contrast monochrome typography for instant feed legibility.',
      audio: 'Sync-ready beat markers for versatile reel or title-card use.',
    },
    deliverables: ['Seamless Loop', 'Kinetic Typography', 'AE Project'],
  },
  {
    id: '3d-gautam-buddha-intro',
    index: '05',
    title: '3D Gautam Buddha Intro',
    category: '3D & Intros',
    aspectRatio: '16:9',
    formatLabel: 'After Effects • 3D Motion',
    resolution: '1920×1080',
    fps: '24 FPS',
    runtime: 'INTRO',
    year: '2026',
    role: '3D Motion Designer',
    software: ['After Effects', '3D Motion'],
    accent: 'violet',
    tagline:
      'Atmospheric 3D title intro blending spatial camera movement, sculptural lighting, and serene pacing.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312271/buddha_1.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312271/buddha_1.mp4',
    posterGradient:
      'radial-gradient(circle at 50% 30%, rgba(167,139,250,0.25), transparent 55%), linear-gradient(150deg, #14131a 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Slow, reverent camera glide establishing scale and presence.',
      transitions: '3D depth parallax, subtle haze reveal, and atmospheric light falloff.',
      color: 'Muted warm metallic highlights against deep shadowed backdrops.',
      audio: 'Spatial reverb bed reinforcing the calm, monumental tone.',
    },
    deliverables: ['3D Intro Sequence', 'Lighting & Comp', 'Final Master'],
  },
  {
    id: 'infinite-door-loop',
    index: '06',
    title: 'Infinite Door Loop',
    category: '3D & Intros',
    aspectRatio: '16:9',
    formatLabel: 'After Effects • Seamless Loop',
    resolution: '1920×1080',
    fps: '24 FPS',
    runtime: 'LOOP',
    year: '2026',
    role: 'Motion & Compositing Artist',
    software: ['After Effects'],
    accent: 'lime',
    tagline:
      'Recursive 3D doorway match-cut creating an endless visual portal loop.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/film_Linked_Comp_03.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/film_Linked_Comp_03.mp4',
    posterGradient:
      'radial-gradient(circle at 60% 40%, rgba(217,249,157,0.2), transparent 55%), linear-gradient(145deg, #131611 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Constant exponential dolly-in speed calibrated to loop seamlessly.',
      transitions: 'Masked doorway portal wipe using linked After Effects compositions.',
      color: 'Balanced interior-to-exterior exposure match across the threshold.',
      audio: 'Continuous rhythmic ambient wash for endless playback.',
    },
    deliverables: ['Seamless Portal Loop', 'Linked Comp Rig', 'Master Render'],
  },
  {
    id: 'sci-fi-movie-trailer',
    index: '07',
    title: 'Sci-Fi Movie Trailer',
    category: 'Narrative & Trailers',
    aspectRatio: '16:9',
    formatLabel: 'Premiere Pro • After Effects',
    resolution: '1920×1080',
    fps: '24 FPS',
    runtime: 'TRAILER',
    year: '2026',
    role: 'Trailer Editor & Motion Designer',
    software: ['Premiere Pro', 'After Effects'],
    accent: 'coral',
    tagline:
      'Cinematic sci-fi teaser combining dramatic title reveals, escalating cut rhythms, and atmospheric grading.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/movietitle.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312268/movietitle.mp4',
    posterGradient:
      'radial-gradient(circle at 50% 25%, rgba(251,113,133,0.25), transparent 55%), linear-gradient(145deg, #181214 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Classic teaser build from tense silence into rapid percussive title hits.',
      transitions: 'Hard blackout cuts and stylized sci-fi title card reveals.',
      color: 'Moody high-contrast cinema palette with cool shadow separation.',
      audio: 'Layered risers, sub impacts, and dramatic end-sting timing.',
    },
    deliverables: ['Trailer Cut', 'Title Design', 'Audio Mix'],
  },
  {
    id: 'astronaut-motion-graphics',
    index: '08',
    title: 'Astronaut Motion Graphics',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'MOTION',
    year: '2026',
    role: 'Motion Graphics Designer',
    software: ['After Effects'],
    accent: 'violet',
    tagline:
      'Space-themed visual composition layering parallax depth, atmospheric glow, and crisp animated accents.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312243/Comp_1_4.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312243/Comp_1_4.mp4',
    posterGradient:
      'radial-gradient(circle at 60% 70%, rgba(167,139,250,0.25), transparent 55%), linear-gradient(150deg, #14131a 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Weightless floating motion balanced by crisp graphic callouts.',
      transitions: 'Multi-plane parallax layers with subtle drift and scale curves.',
      color: 'Deep cosmic blacks punctuated by bright rim highlights.',
      audio: 'Atmospheric sci-fi bed supporting visual drift.',
    },
    deliverables: ['Motion Composition', 'Parallax Rig', 'HD Master'],
  },
  {
    id: '4-3-short-film',
    index: '09',
    title: '4:3 Short Film',
    category: 'Narrative & Trailers',
    aspectRatio: '4:3',
    formatLabel: 'Premiere Pro • DaVinci Resolve',
    resolution: '1920×1440',
    fps: '24 FPS',
    runtime: 'FILM',
    year: '2026',
    role: 'Lead Editor & Colorist',
    software: ['Premiere Pro', 'DaVinci Resolve'],
    accent: 'violet',
    tagline:
      'Intimate 4:3 narrative short film cut with deliberate breath, natural sound design, and DaVinci Resolve color finishing.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312203/film11.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312203/film11.mp4',
    posterGradient:
      'radial-gradient(circle at 30% 25%, rgba(167,139,250,0.28), transparent 55%), linear-gradient(145deg, #15151b 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Longer L-cuts and J-cuts let emotion carry across cuts before visual reveals.',
      transitions: 'Motivated hard cuts and match-action preserving authentic 4:3 framing.',
      color: 'Balanced filmic contrast and skin tones graded in DaVinci Resolve.',
      audio: 'Natural ambience and subtle room-tone layering beneath the cut.',
    },
    deliverables: ['4:3 Narrative Master', 'Sound Design', 'DaVinci Grade'],
  },
  {
    id: 'mac-motion-graphics',
    index: '10',
    title: 'Mac Motion Graphics',
    category: 'Motion Graphics & VFX',
    aspectRatio: '16:9',
    formatLabel: 'After Effects',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'MOTION',
    year: '2026',
    role: 'Motion Graphics Designer',
    software: ['After Effects'],
    accent: 'lime',
    tagline:
      'Apple-inspired product motion showcase featuring sleek glass lighting, clean framing, and fluid easing.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312097/mac.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312097/mac.mp4',
    posterGradient:
      'radial-gradient(circle at 75% 25%, rgba(217,249,157,0.2), transparent 52%), linear-gradient(145deg, #131516 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Crisp minimalist tempo giving every bevel and UI transition room to breathe.',
      transitions: 'Precision bezier motion paths with subtle sheen passes.',
      color: 'Clean studio contrast with brushed-metal highlights.',
      audio: 'Minimalist clicks and clean tonal transitions.',
    },
    deliverables: ['Product Motion Edit', 'Lighting Pass', 'HD Master'],
  },
  {
    id: 'fifa-intro-edit',
    index: '11',
    title: 'FIFA Intro Edit',
    category: '3D & Intros',
    aspectRatio: '16:9',
    formatLabel: 'After Effects • Premiere Pro',
    resolution: '1920×1080',
    fps: '60 FPS',
    runtime: 'INTRO',
    year: '2026',
    role: 'Intro Editor & Motion Designer',
    software: ['After Effects', 'Premiere Pro'],
    accent: 'lime',
    tagline:
      'High-energy sports broadcast intro edit packed with beat-synced flashes, bold titles, and stadium pacing.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312085/Comp_1_2_1.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312085/Comp_1_2_1.mp4',
    posterGradient:
      'radial-gradient(circle at 70% 25%, rgba(163,230,53,0.24), transparent 50%), linear-gradient(160deg, #131611 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Fast percussive montage locked tightly to downbeats and crowd surges.',
      transitions: 'Speed-ramps, light-flash hits, and dynamic title slams.',
      color: 'Punchy broadcast contrast engineered for maximum visual impact.',
      audio: 'Risers, stadium hits, and tight bass drops synced to every cut.',
    },
    deliverables: ['Broadcast Intro', 'Beat-Sync Edit', 'Title Graphics'],
  },
  {
    id: 'arijit-singh-kinetic-typography',
    index: '12',
    title: 'Arijit Singh Kinetic Typography',
    category: 'Short-Form Reels',
    aspectRatio: '9:16',
    formatLabel: 'After Effects • Typography',
    resolution: '1080×1920',
    fps: '30 FPS',
    runtime: 'REEL',
    year: '2026',
    role: 'Short-Form Editor & Typographer',
    software: ['After Effects'],
    accent: 'coral',
    tagline:
      'Expressive vertical lyric reel pairing emotive musical timing with fluid kinetic typography.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312799/Video-42170.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312799/Video-42170.mp4',
    posterGradient:
      'radial-gradient(circle at 25% 75%, rgba(251,113,133,0.24), transparent 52%), linear-gradient(160deg, #191215 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Frame-accurate lyric entries matched to vocal phrasing and breathing.',
      transitions: 'Smooth opacity fades, tracking reveals, and gentle motion blur.',
      color: 'Warm moody grading keeping typography readable on mobile OLED screens.',
      audio: 'Clean vocal-led mix calibrated for short-form social feeds.',
    },
    deliverables: ['9:16 Vertical Reel', 'Kinetic Lyrics', 'Social Master'],
  },
  {
    id: 'motivation-podcast-edit',
    index: '13',
    title: 'Motivation Podcast Edit',
    category: 'Short-Form Reels',
    aspectRatio: '9:16',
    formatLabel: 'Premiere Pro • Retention Edit',
    resolution: '1080×1920',
    fps: '30 FPS',
    runtime: 'REEL',
    year: '2026',
    role: 'Short-Form Retention Editor',
    software: ['Premiere Pro'],
    accent: 'lime',
    tagline:
      'High-retention vertical podcast clip engineered with sharp 3-second hooks, dynamic captions, and punchy audio.',
    previewVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312898/Video-52442.mp4',
    fullVideoUrl:
      'https://res.cloudinary.com/qtupuw4f/video/upload/v1798312898/Video-52442.mp4',
    posterGradient:
      'radial-gradient(circle at 75% 25%, rgba(217,249,157,0.22), transparent 52%), linear-gradient(160deg, #131611 0%, #09090b 100%)',
    breakdown: {
      pacing: 'Tight dead-air removal and pattern interrupts keeping retention high through the payoff.',
      transitions: 'Dynamic zoom punch-ins and emphasized word-by-word caption highlights.',
      color: 'Clean, contrast-boosted speaker framing with subtle edge vignette.',
      audio: 'Crisp dialogue leveling with tasteful tension risers underneath key lines.',
    },
    deliverables: ['9:16 Reel Cut', 'Retention Captions', 'SFX Mix'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'freelance-editor',
    period: '2025 – PRESENT',
    role: 'Freelance Video Editor & Motion Graphics Designer',
    organization: 'Self-Employed',
    location: 'Remote / Global',
    type: 'Creative',
    summary:
      'Producing high-retention short-form Reels/Shorts, narrative 4:3 cuts, long-form YouTube edits, kinetic typography, and custom flow transitions for creators and digital brands.',
    highlights: [
      'Engineered 3-second visual hooks and sound-designed montages in Premiere Pro & After Effects 2026.',
      'Built custom Aescripts Flow velocity curves, radial blurs, and light-glow transition rigs.',
      'Delivered frame-accurate 4:3, 9:16, and 16:9 masters with DaVinci Resolve color finishing.',
    ],
  },
  {
    id: 'tesselonix-intern',
    period: 'JUN 2026 – JUL 2026',
    role: 'Full Stack Developer Intern',
    organization: 'Tesselonix Private Limited',
    location: 'Remote',
    type: 'Engineering',
    summary:
      'Built modern web platforms and interactive interfaces—sharpening systems thinking, product storytelling, and technical execution that elevates motion & SaaS video work.',
    highlights: [
      'Shipped responsive full-stack features with clean component architecture and state management.',
      'Bridged engineering precision with visual UI rhythm, ideal for product launches and tech explainers.',
    ],
  },
  {
    id: 'vips-btech',
    period: '2024 – 2028',
    role: 'B.Tech in AI & Data Science',
    organization: 'VIPS-TC, GGSIPU',
    location: 'New Delhi, India',
    type: 'Education',
    summary:
      'Combining analytical computer science & AI fluency with visual storytelling, rhythm, and studio-grade post-production.',
    highlights: [
      'Active intersection of computational logic, generative tooling, and creative direction.',
    ],
  },
];

export const TOOLS_STACK: ToolItem[] = [
  {
    name: 'Adobe Premiere Pro',
    category: 'PRIMARY NLE',
    role: 'Narrative pacing, short-form retention cuts, multi-cam podcast sync, and multi-track dialogue & SFX mixing.',
    tags: ['Narrative', 'Short-Form', 'Multi-Cam', 'Audio Sync'],
    accent: 'violet',
  },
  {
    name: 'Adobe After Effects 2026',
    category: 'MOTION & VFX',
    role: 'Flow edits, speed-ramps, radial blurs, additive light-glows, and kinetic typography systems.',
    tags: ['Flow Edits', 'Radial Blur', 'Light-Glows', 'Kinetic Type'],
    accent: 'lime',
  },
  {
    name: 'AE Plugin Ecosystem',
    category: 'SPEED & PRECISION',
    role: 'Custom easing curves and modular vector animation powered by industry-standard After Effects extensions.',
    tags: ['Aescripts Flow', 'Mister Horse', 'Motion Tools', 'Trim Pack'],
    accent: 'coral',
  },
  {
    name: 'DaVinci Resolve',
    category: 'COLOR & FINISHING',
    role: 'Node-based color grading, skin-tone balancing, filmic contrast curves, and final delivery.',
    tags: ['Color Grading', 'Look Dev', 'Finishing'],
    accent: 'lime',
  },
  {
    name: 'Adobe Photoshop',
    category: 'DESIGN & ASSETS',
    role: 'High-CTR YouTube thumbnails, custom matte cutouts, texture overlays, and title card assets.',
    tags: ['Thumbnails', 'Masking', 'Title Assets'],
    accent: 'violet',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Rough Cut & Hook',
    description:
      'Story spine, pacing architecture, and first-3-second retention engineering.',
  },
  {
    step: '02',
    title: 'Motion, VFX & Sound',
    description:
      'Flow speed-ramps, kinetic typography, radial glows, risers, and tactile SFX.',
  },
  {
    step: '03',
    title: 'Color Grade & Export',
    description:
      'DaVinci Resolve finishing and platform-calibrated 4:3, 9:16, or 16:9 masters.',
  },
];
