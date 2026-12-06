import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, Check, MessageCircle, Layers, Wand2 } from 'lucide-react';
import { STUDIO, WA_HELLO, waLink } from '../data/studio';

type BookingMode = 'presets' | 'custom';
export type ServiceOption = 'Makeup' | 'Draping' | 'Mehendi' | 'Bridal Shoots' | 'Bridesmaids & Family';

export interface PackagePrefill {
  id: number;
  services: ServiceOption[];
  note?: string;
  makeupStyle?: string;
  drapingStyle?: string;
  mehendiStyle?: string;
  shootStyles?: string[];
}

const CUSTOM_SERVICE_OPTIONS: ServiceOption[] = [
  'Makeup',
  'Draping',
  'Mehendi',
  'Bridal Shoots',
  'Bridesmaids & Family',
];

const OCCASIONS = ['Engagement', 'Mehendi & Haldi', 'Sangeet', 'Wedding', 'Reception'] as const;

const MAKEUP_FINISHES = [
  'HD Makeup',
  'Airbrush Makeup',
  'Dewy / Glowy',
  'Matte',
  'Minimal / Natural',
  'Soft Glam',
  'Full Glam',
] as const;

const DRAPING_STYLES = [
  'Madisar',
  'Kerala',
  'Double Saree',
  'Butterfly',
  'Cape',
  'Mermaid',
  'Belted',
  'Lehenga',
  'Dhoti',
] as const;

const HAIRSTYLES = [
  'Traditional Jadai / Floral Bun',
  'Sleek Low Bun',
  'Soft Waves / Open Hair',
  'Textured Braid',
  'Classic Bridal Juda',
] as const;

const EYE_PREFS = [
  'Soft Neutral Shimmer',
  'Smokey / Kohl-Rimmed',
  'Classic Winged Liner',
  'Cut-Crease / Glitter',
  'Natural Barely-There',
] as const;

const LASH_OPTIONS = [
  'Natural Wispy',
  'Full Volume',
  'Individual Clusters',
  'No False Lashes',
] as const;

const LOOK_VIBES = ['Traditional', 'Contemporary', 'Fusion'] as const;

const MEHENDI_STYLES = [
  'Arabic',
  'Traditional',
  'Minimal',
  'Floral',
  'Bridal Full Hand',
  'Feet Mehendi',
  'Bridesmaid',
] as const;

const MEHENDI_AREAS = [
  'Both hands – Front',
  'Both hands – Front and back',
  'Full hands up to elbow',
  'Feet',
  'Bridesmaids mehendi',
  'Family mehendi',
] as const;

const SHOOT_CATEGORIES = [
  'Bridal Portrait',
  'Getting Ready',
  'Details & Jewellery',
  'Wedding Moments',
  'Bridal Films',
  'Outdoor Bridal Photoshoot',
  'Editorial & Glamour Shoot',
] as const;

const EDITED_PHOTO_COUNTS = ['25', '50', '100', '150+', 'Full Gallery'] as const;

const SHOOT_EXTRAS = [
  'Short Instagram reel',
  'Cinematic wedding reel',
  'Behind-the-scenes video',
  'Pre-wedding bridal portraits',
] as const;

interface PresetPackage {
  id: string;
  tag: string;
  name: string;
  highlights: string[];
  desc: string;
  estimateRange: [number, number];
  selectedServices: ServiceOption[];
  occasions: string[];
  occasionConfigs: Record<string, { makeup: string; draping: string }>;
  makeupPrefs: {
    hairstyle: string;
    eyes: string;
    lashes: string;
    vibe: string;
  };
  mehendiStyle: string;
  mehendiAreas: string[];
  shootStyles: string[];
  editedPhotos: string;
  shootExtras: string[];
  includesSquad?: boolean;
}

const PRESET_PACKAGES: PresetPackage[] = [
  {
    id: 'essentials',
    tag: 'Starter Package',
    name: '1. The Bride Essentials',
    highlights: ['One bridal makeup look', 'One saree draping', 'Basic bridal portraits'],
    desc: 'For brides looking for an elegant essential look.',
    estimateRange: [24000, 32000],
    selectedServices: ['Makeup', 'Draping', 'Bridal Shoots'],
    occasions: ['Wedding'],
    occasionConfigs: {
      Wedding: { makeup: 'HD Makeup', draping: 'Kerala' },
    },
    makeupPrefs: {
      hairstyle: 'Classic Bridal Juda',
      eyes: 'Soft Neutral Shimmer',
      lashes: 'Natural Wispy',
      vibe: 'Traditional',
    },
    mehendiStyle: 'Arabic',
    mehendiAreas: [],
    shootStyles: ['Bridal Portrait'],
    editedPhotos: '25',
    shootExtras: [],
  },
  {
    id: 'traditional',
    tag: 'Timeless Traditions',
    name: '2. The Traditional Tale',
    highlights: [
      'Bridal makeup',
      'Traditional saree draping',
      'Full-hand bridal mehendi',
      'Bridal portraits',
    ],
    desc: 'For brides who love timeless traditions.',
    estimateRange: [34000, 44000],
    selectedServices: ['Makeup', 'Draping', 'Mehendi', 'Bridal Shoots'],
    occasions: ['Wedding'],
    occasionConfigs: {
      Wedding: { makeup: 'HD Makeup', draping: 'Madisar' },
    },
    makeupPrefs: {
      hairstyle: 'Traditional Jadai / Floral Bun',
      eyes: 'Classic Winged Liner',
      lashes: 'Natural Wispy',
      vibe: 'Traditional',
    },
    mehendiStyle: 'Bridal Full Hand',
    mehendiAreas: ['Full hands up to elbow', 'Feet'],
    shootStyles: ['Bridal Portrait', 'Details & Jewellery'],
    editedPhotos: '50',
    shootExtras: [],
  },
  {
    id: 'royal',
    tag: 'Complete Luxury Experience',
    name: '3. The Royal Bride Experience',
    highlights: [
      'Premium bridal makeup',
      'Customized draping',
      'Bridal mehendi',
      'Bridal photoshoot',
      'Wedding highlight film',
    ],
    desc: 'For a complete luxury bridal experience.',
    estimateRange: [54000, 72000],
    selectedServices: ['Makeup', 'Draping', 'Mehendi', 'Bridal Shoots'],
    occasions: ['Wedding', 'Reception'],
    occasionConfigs: {
      Wedding: { makeup: 'HD Makeup', draping: 'Madisar' },
      Reception: { makeup: 'Full Glam', draping: 'Belted' },
    },
    makeupPrefs: {
      hairstyle: 'Sleek Low Bun',
      eyes: 'Soft Neutral Shimmer',
      lashes: 'Full Volume',
      vibe: 'Fusion',
    },
    mehendiStyle: 'Traditional',
    mehendiAreas: ['Full hands up to elbow', 'Feet'],
    shootStyles: ['Bridal Portrait', 'Wedding Moments', 'Bridal Films'],
    editedPhotos: '100',
    shootExtras: ['Cinematic wedding reel', 'Behind-the-scenes video'],
  },
  {
    id: 'squad',
    tag: 'Bride & Favourite People',
    name: '4. The Wedding Squad',
    highlights: [
      "Bride's makeup",
      'Bridesmaid makeup',
      'Bridesmaid mehendi',
      'Multiple saree draping',
      'Group photographs',
    ],
    desc: 'For brides who want their favourite people included.',
    estimateRange: [44000, 60000],
    selectedServices: ['Makeup', 'Draping', 'Mehendi', 'Bridal Shoots', 'Bridesmaids & Family'],
    occasions: ['Wedding'],
    occasionConfigs: {
      Wedding: { makeup: 'Soft Glam', draping: 'Double Saree' },
    },
    makeupPrefs: {
      hairstyle: 'Soft Waves / Open Hair',
      eyes: 'Soft Neutral Shimmer',
      lashes: 'Natural Wispy',
      vibe: 'Contemporary',
    },
    mehendiStyle: 'Bridesmaid',
    mehendiAreas: ['Both hands – Front and back', 'Bridesmaids mehendi'],
    shootStyles: ['Bridal Portrait', 'Getting Ready', 'Wedding Moments'],
    editedPhotos: '100',
    shootExtras: ['Short Instagram reel'],
    includesSquad: true,
  },
];

function triggerExternalLink(url: string) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function PackageBuilder({ prefill }: { prefill?: PackagePrefill | null }) {
  const [mode, setMode] = useState<BookingMode>(() => (prefill ? 'custom' : 'presets'));
  const [selectedPresetId, setSelectedPresetId] = useState<string>('essentials');

  // Custom / Build Your Own state (supports 1, 2, or all services)
  const [selectedServices, setSelectedServices] = useState<ServiceOption[]>(() =>
    prefill && prefill.services.length > 0 ? prefill.services : ['Makeup', 'Draping'],
  );
  const [occasions, setOccasions] = useState<string[]>(['Wedding']);
  const [occasionConfigs, setOccasionConfigs] = useState<
    Record<string, { makeup: string; draping: string }>
  >({
    Engagement: { makeup: 'Soft Glam', draping: 'Butterfly' },
    'Mehendi & Haldi': { makeup: 'Minimal / Natural', draping: 'Dhoti' },
    Sangeet: { makeup: 'Dewy / Glowy', draping: 'Cape' },
    Wedding: { makeup: 'HD Makeup', draping: 'Kerala' },
    Reception: { makeup: 'Full Glam', draping: 'Belted' },
  });

  // Makeup additional choices
  const [hairstyle, setHairstyle] = useState<string>(HAIRSTYLES[0]);
  const [eyePref, setEyePref] = useState<string>(EYE_PREFS[0]);
  const [lashes, setLashes] = useState<string>(LASH_OPTIONS[0]);
  const [lookVibe, setLookVibe] = useState<string>(LOOK_VIBES[0]);

  // Mehendi state
  const [mehendiStyle, setMehendiStyle] = useState<string>('Arabic');
  const [mehendiAreas, setMehendiAreas] = useState<string[]>([
    'Both hands – Front and back',
  ]);

  // Bridal Shoots / Photography state
  const [shootStyles, setShootStyles] = useState<string[]>(['Bridal Portrait']);
  const [editedPhotos, setEditedPhotos] = useState<string>('50');
  const [shootExtras, setShootExtras] = useState<string[]>(['Short Instagram reel']);

  // Bridesmaid & Family styling
  const [bridesmaidCount, setBridesmaidCount] = useState<number>(3);

  // Shared event & venue details
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState(() => prefill?.note || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [waSentUrl, setWaSentUrl] = useState('');

  useEffect(() => {
    if (!prefill) return;
    setMode('custom');
    if (prefill.services.length > 0) {
      setSelectedServices(prefill.services);
    }
    if (prefill.makeupStyle) {
      setOccasionConfigs((prev) => ({
        ...prev,
        Wedding: { ...(prev.Wedding || { draping: 'Kerala' }), makeup: prefill.makeupStyle! },
      }));
    }
    if (prefill.drapingStyle) {
      setOccasionConfigs((prev) => ({
        ...prev,
        Wedding: { ...(prev.Wedding || { makeup: 'HD Makeup' }), draping: prefill.drapingStyle! },
      }));
    }
    if (prefill.mehendiStyle) {
      setMehendiStyle(prefill.mehendiStyle);
    }
    if (prefill.shootStyles && prefill.shootStyles.length > 0) {
      setShootStyles(prefill.shootStyles);
    }
    if (prefill.note) {
      setNotes(prefill.note);
    }
  }, [prefill]);

  const activePreset = useMemo(
    () => PRESET_PACKAGES.find((p) => p.id === selectedPresetId) || PRESET_PACKAGES[0],
    [selectedPresetId],
  );

  const toggleItem = (list: string[], value: string): string[] =>
    list.includes(value) ? list.filter((i) => i !== value) : [...list, value];

  const toggleService = (svc: ServiceOption) => {
    setErrorMsg('');
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc],
    );
  };

  const toggleOccasion = (occ: string) => {
    setErrorMsg('');
    setOccasions((prev) => toggleItem(prev, occ));
  };

  const updateOccasionConfig = (occ: string, field: 'makeup' | 'draping', value: string) => {
    setOccasionConfigs((prev) => ({
      ...prev,
      [occ]: {
        ...(prev[occ] || { makeup: 'HD Makeup', draping: 'Kerala' }),
        [field]: value,
      },
    }));
  };

  const handleMehendiStyleSelect = (style: string) => {
    setMehendiStyle(style);
    if (style === 'Bridal Full Hand' && !mehendiAreas.includes('Full hands up to elbow')) {
      setMehendiAreas((prev) => [...prev, 'Full hands up to elbow']);
    }
    if (style === 'Feet Mehendi' && !mehendiAreas.includes('Feet')) {
      setMehendiAreas((prev) => [...prev, 'Feet']);
    }
    if (style === 'Bridesmaid' && !mehendiAreas.includes('Bridesmaids mehendi')) {
      setMehendiAreas((prev) => [...prev, 'Bridesmaids mehendi']);
    }
  };

  const hasMakeup = selectedServices.includes('Makeup');
  const hasDraping = selectedServices.includes('Draping');
  const hasMehendi = selectedServices.includes('Mehendi');
  const hasShoots = selectedServices.includes('Bridal Shoots');
  const hasSquadService = selectedServices.includes('Bridesmaids & Family');

  const needsBridesmaidCount =
    mode === 'presets'
      ? Boolean(activePreset.includesSquad)
      : hasSquadService ||
        (hasMehendi &&
          (mehendiStyle === 'Bridesmaid' || mehendiAreas.includes('Bridesmaids mehendi')));

  const isBridalMehendi =
    mehendiStyle === 'Bridal Full Hand' || mehendiStyle === 'Traditional';

  const hasBridalFilmSelected =
    mode === 'custom' && hasShoots && shootStyles.includes('Bridal Films');

  // Build unified summary model for YOUR BRIDAL TALE card
  const summary = useMemo(() => {
    if (mode === 'presets') {
      const hasPresetMehendi = activePreset.selectedServices.includes('Mehendi');
      const hasPresetShoots = activePreset.selectedServices.includes('Bridal Shoots');
      const makeupList = activePreset.occasions.map(
        (o) => activePreset.occasionConfigs[o]?.makeup || 'HD Makeup',
      );
      const drapingList = activePreset.occasions.map(
        (o) => activePreset.occasionConfigs[o]?.draping || 'Kerala',
      );

      let min = activePreset.estimateRange[0];
      let max = activePreset.estimateRange[1];
      if (activePreset.includesSquad && bridesmaidCount > 3) {
        min += (bridesmaidCount - 3) * 2500;
        max += (bridesmaidCount - 3) * 4000;
      }

      return {
        occasionsLine: activePreset.occasions.join(' · '),
        makeupLine: `${Array.from(new Set(makeupList)).join(' · ')} (${activePreset.makeupPrefs.vibe})`,
        drapingLine: Array.from(new Set(drapingList)).join(' · '),
        mehendiLine: hasPresetMehendi
          ? `${activePreset.mehendiStyle}${
              activePreset.mehendiAreas.length
                ? ` · ${activePreset.mehendiAreas.join(' · ')}`
                : ''
            }`
          : '',
        shootLine: hasPresetShoots
          ? `${activePreset.shootStyles.join(' · ')} · ${activePreset.editedPhotos} edited photos${
              activePreset.shootExtras.length ? ` · ${activePreset.shootExtras.join(' · ')}` : ''
            }`
          : '',
        bridesmaidsLine: activePreset.includesSquad ? `${bridesmaidCount} Bridesmaids` : '',
        serviceCount: activePreset.selectedServices.length,
        estimate: [min, max] as [number, number],
        presetName: activePreset.name,
      };
    }

    // Custom Build Your Own (works cleanly for 1, 2, or all services)
    const activeOccasions = occasions.length > 0 ? occasions : ['Single Event'];
    const makeupDetails = hasMakeup
      ? occasions.length > 1
        ? `${occasions
            .map((o) => `${o}: ${occasionConfigs[o]?.makeup || 'HD Makeup'}`)
            .join(' · ')} (${lookVibe}, ${hairstyle})`
        : `${occasionConfigs[activeOccasions[0]]?.makeup || 'HD Makeup'} · ${lookVibe} · ${hairstyle} · ${eyePref}`
      : '';

    const drapingDetails = hasDraping
      ? occasions.length > 1
        ? occasions
            .map((o) => `${o}: ${occasionConfigs[o]?.draping || 'Kerala'}`)
            .join(' · ')
        : occasionConfigs[activeOccasions[0]]?.draping || 'Kerala'
      : '';

    let min = 0;
    let max = 0;
    if (hasMakeup) {
      min += activeOccasions.length * 11500;
      max += activeOccasions.length * 16500;
    }
    if (hasDraping) {
      min += activeOccasions.length * 2800;
      max += activeOccasions.length * 4500;
    }
    if (hasMehendi) {
      min += 5500 + mehendiAreas.length * 1400;
      max += 8500 + mehendiAreas.length * 2200;
    }
    if (hasShoots) {
      const catCount = Math.max(1, shootStyles.length);
      min += 10000 + catCount * 3000 + shootExtras.length * 2500;
      max += 15000 + catCount * 4500 + shootExtras.length * 4000;
    }
    if (needsBridesmaidCount) {
      min += bridesmaidCount * 2500;
      max += bridesmaidCount * 4000;
    }
    if (selectedServices.length >= 2) {
      min = Math.round((min * 0.92) / 500) * 500;
      max = Math.round((max * 0.92) / 500) * 500;
    }

    return {
      occasionsLine:
        hasMakeup || hasDraping
          ? occasions.join(' · ') || 'Select an occasion'
          : selectedServices.join(' · ') || 'Select a service',
      makeupLine: makeupDetails,
      drapingLine: drapingDetails,
      mehendiLine: hasMehendi
        ? [mehendiStyle, ...mehendiAreas].filter(Boolean).join(' · ')
        : '',
      shootLine: hasShoots
        ? [
            ...(shootStyles.length ? shootStyles : ['Bridal Portrait']),
            `${editedPhotos} edited photos`,
            ...shootExtras,
          ]
            .filter(Boolean)
            .join(' · ')
        : '',
      bridesmaidsLine: needsBridesmaidCount ? `${bridesmaidCount} Bridesmaids` : '',
      serviceCount: selectedServices.length,
      estimate: min > 0 ? ([min, max] as [number, number]) : null,
      presetName: '',
    };
  }, [
    mode,
    activePreset,
    selectedServices,
    hasMakeup,
    hasDraping,
    hasMehendi,
    hasShoots,
    occasions,
    occasionConfigs,
    hairstyle,
    eyePref,
    lookVibe,
    mehendiStyle,
    mehendiAreas,
    shootStyles,
    editedPhotos,
    shootExtras,
    needsBridesmaidCount,
    bridesmaidCount,
  ]);

  const enquiryWhatsAppUrl = useMemo(() => {
    const lines: string[] = [
      `${WA_HELLO}I would like to enquire about a bridal package from ${STUDIO.name}:`,
      mode === 'presets'
        ? `Ready-Made Package: ${summary.presetName}`
        : `Custom Package (${selectedServices.join(', ') || 'No service selected yet'})`,
      summary.occasionsLine ? `Occasions / Scope: ${summary.occasionsLine}` : '',
      summary.makeupLine
        ? `Makeup: ${summary.makeupLine} | Eyes: ${eyePref} | Lashes: ${lashes}`
        : '',
      summary.drapingLine ? `Draping: ${summary.drapingLine}` : '',
      summary.mehendiLine ? `Mehendi: ${summary.mehendiLine}` : '',
      summary.shootLine ? `Photography: ${summary.shootLine}` : '',
      summary.bridesmaidsLine ? `Bridesmaids: ${summary.bridesmaidsLine}` : '',
      summary.estimate
        ? `Estimated Range: ${formatInr(summary.estimate[0])} – ${formatInr(summary.estimate[1])}`
        : '',
      `Event Date: ${eventDate || '-'}`,
      `Venue / Location: ${location || '-'}`,
      notes ? `Notes: ${notes}` : '',
    ].filter(Boolean);
    return waLink(lines.join('\n'));
  }, [
    mode,
    selectedServices,
    summary,
    eyePref,
    lashes,
    eventDate,
    location,
    notes,
  ]);

  const handleSendWhatsApp = () => {
    if (mode === 'custom') {
      if (selectedServices.length === 0) {
        setErrorMsg('Please select at least one service to build your custom quote.');
        return;
      }
      if ((hasMakeup || hasDraping) && occasions.length === 0) {
        setErrorMsg('Please choose at least one occasion for your makeup or draping.');
        return;
      }
    }
    setErrorMsg('');
    setWaSentUrl(enquiryWhatsAppUrl);
    triggerExternalLink(enquiryWhatsAppUrl);
  };

  const handleReset = () => {
    setSelectedServices(['Makeup', 'Draping']);
    setOccasions(['Wedding']);
    setMehendiStyle('Arabic');
    setMehendiAreas(['Both hands – Front and back']);
    setShootStyles(['Bridal Portrait']);
    setEditedPhotos('50');
    setShootExtras([]);
    setBridesmaidCount(3);
    setEventDate('');
    setLocation('');
    setNotes('');
    setErrorMsg('');
    setWaSentUrl('');
  };

  const primaryCtaLabel = mode === 'presets' ? 'Book This Package' : 'Get My Custom Quote';

  return (
    <div>
      {/* 2 Ways to Book */}
      <div className="pb-modes" role="tablist" aria-label="Booking modes">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'presets'}
          className={`pb-mode-btn ${mode === 'presets' ? 'on' : ''}`}
          onClick={() => {
            setMode('presets');
            setErrorMsg('');
            setWaSentUrl('');
          }}
        >
          <span className="pb-mode-num">01 · Simple &amp; Curated</span>
          <span className="pb-mode-title">Ready-Made Bridal Packages</span>
          <span className="pb-mode-desc">
            Four signature bridal suites curated for effortless booking—pick one and book
            directly.
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'custom'}
          className={`pb-mode-btn ${mode === 'custom' ? 'on' : ''}`}
          onClick={() => {
            setMode('custom');
            setErrorMsg('');
            setWaSentUrl('');
          }}
        >
          <span className="pb-mode-num">02 · Customise 1, 2, or All Services</span>
          <span className="pb-mode-title">Build Your Own Package</span>
          <span className="pb-mode-desc">
            Select just one service, two services, or a full wedding suite with your event details
            for a custom quote.
          </span>
        </button>
      </div>

      <div className="pb-layout">
        {/* Left Configurator Column */}
        <div>
          {mode === 'presets' && (
            <div className="pb-section">
              <div className="pb-section-head">
                <h2 className="pb-section-title">Choose a Ready-Made Bridal Package</h2>
                <span className="lab inline-flex items-center gap-1">
                  <Sparkles size={14} /> Curated Suites
                </span>
              </div>

              <div className="pb-presets">
                {PRESET_PACKAGES.map((preset) => {
                  const active = selectedPresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`pb-preset ${active ? 'on' : ''}`}
                      onClick={() => {
                        setSelectedPresetId(preset.id);
                        setWaSentUrl('');
                      }}
                    >
                      <span className="pb-preset-tag">{preset.tag}</span>
                      <h3>{preset.name}</h3>
                      <ul className="pb-preset-list">
                        {preset.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <p>{preset.desc}</p>
                      <span className="pb-preset-price">
                        Est. {formatInr(preset.estimateRange[0])} –{' '}
                        {formatInr(preset.estimateRange[1])}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activePreset.includesSquad && (
                <div className="pb-smart-box flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="pb-smart-title mb-0">Number of Bridesmaids</p>
                    <p className="text-[0.84rem] mb-0">
                      Adjust squad size for coordinated makeup, mehendi &amp; draping.
                    </p>
                  </div>
                  <div className="pb-stepper">
                    <button
                      type="button"
                      aria-label="Decrease bridesmaids"
                      onClick={() => setBridesmaidCount((c) => Math.max(1, c - 1))}
                    >
                      −
                    </button>
                    <span>{bridesmaidCount}</span>
                    <button
                      type="button"
                      aria-label="Increase bridesmaids"
                      onClick={() => setBridesmaidCount((c) => Math.min(20, c + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

          {mode === 'custom' && (
            <>
              {/* 1. Service Selection (supports 1, 2, or all services) */}
              <div className="pb-section">
                <div className="pb-section-head">
                  <h2 className="pb-section-title">1. Select Your Services</h2>
                  <span className="lab">Pick 1, 2, or combine all</span>
                </div>
                <p className="text-[0.9rem] mb-3">
                  Need only Mehendi, just Makeup &amp; Draping, or every service? Select exactly
                  what you need below.
                </p>
                <div className="pb-chips">
                  {CUSTOM_SERVICE_OPTIONS.map((svc) => (
                    <button
                      key={svc}
                      type="button"
                      className={`pb-chip ${selectedServices.includes(svc) ? 'on' : ''}`}
                      onClick={() => toggleService(svc)}
                    >
                      {selectedServices.includes(svc) ? '✓ ' : '+ '}
                      {svc}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Occasions & Makeup / Draping */}
              {(hasMakeup || hasDraping) && (
                <div className="pb-section">
                  <div className="pb-section-head">
                    <h2 className="pb-section-title">
                      Occasions &amp;{' '}
                      {hasMakeup && hasDraping
                        ? 'Makeup & Draping'
                        : hasMakeup
                          ? 'Makeup Style'
                          : 'Draping Style'}
                    </h2>
                    <span className="lab">Select one or more</span>
                  </div>
                  <div className="pb-chips">
                    {OCCASIONS.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        className={`pb-chip ${occasions.includes(occ) ? 'on' : ''}`}
                        onClick={() => toggleOccasion(occ)}
                      >
                        {occasions.includes(occ) ? '✓ ' : '+ '}
                        {occ}
                      </button>
                    ))}
                  </div>

                  {occasions.length > 1 && (
                    <div className="pb-smart-box">
                      <p className="pb-smart-title">
                        <Layers size={15} /> Multi-occasion customization active
                      </p>
                      <p className="text-[0.86rem] mb-0">
                        You chose {occasions.length} occasions—configure separate{' '}
                        {hasMakeup && hasDraping
                          ? 'makeup and draping styles'
                          : hasMakeup
                            ? 'makeup finishes'
                            : 'draping styles'}{' '}
                        for each below.
                      </p>
                    </div>
                  )}

                  {occasions.map((occ) => {
                    const cfg = occasionConfigs[occ] || {
                      makeup: 'HD Makeup',
                      draping: 'Kerala',
                    };
                    return (
                      <div className="pb-occ-card" key={occ}>
                        <div className="pb-occ-label">
                          <span>{occ} Look</span>
                          <span className="lab">Customise</span>
                        </div>
                        <div className="pb-subgrid">
                          {hasMakeup && (
                            <label>
                              Makeup Finish
                              <select
                                value={cfg.makeup}
                                onChange={(e) =>
                                  updateOccasionConfig(occ, 'makeup', e.target.value)
                                }
                              >
                                {MAKEUP_FINISHES.map((finish) => (
                                  <option key={finish} value={finish}>
                                    {finish}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}
                          {hasDraping && (
                            <label>
                              Draping Style
                              <select
                                value={cfg.draping}
                                onChange={(e) =>
                                  updateOccasionConfig(occ, 'draping', e.target.value)
                                }
                              >
                                {DRAPING_STYLES.map((style) => (
                                  <option key={style} value={style}>
                                    {style}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {hasMakeup && (
                    <div className="mt-5 pt-4 border-t border-[var(--line)]">
                      <p className="lab mb-3">Makeup &amp; Styling Preferences</p>
                      <div className="pb-subgrid">
                        <label>
                          Hairstyle
                          <select
                            value={hairstyle}
                            onChange={(e) => setHairstyle(e.target.value)}
                          >
                            {HAIRSTYLES.map((h) => (
                              <option key={h} value={h}>
                                {h}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Eye Makeup Preference
                          <select value={eyePref} onChange={(e) => setEyePref(e.target.value)}>
                            {EYE_PREFS.map((eye) => (
                              <option key={eye} value={eye}>
                                {eye}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          False Lashes
                          <select value={lashes} onChange={(e) => setLashes(e.target.value)}>
                            {LASH_OPTIONS.map((lash) => (
                              <option key={lash} value={lash}>
                                {lash}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Traditional or Contemporary
                          <select value={lookVibe} onChange={(e) => setLookVibe(e.target.value)}>
                            {LOOK_VIBES.map((vibe) => (
                              <option key={vibe} value={vibe}>
                                {vibe}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  )}

                  {hasDraping && (
                    <p className="text-[0.84rem] mt-3 mb-0">
                      Includes advance saree pre-pleating checks and secure on-day pinning.
                    </p>
                  )}
                </div>
              )}

              {/* Mehendi */}
              {hasMehendi && (
                <div className="pb-section">
                  <div className="pb-section-head">
                    <h2 className="pb-section-title">Mehendi</h2>
                    <span className="lab">Style &amp; application area</span>
                  </div>

                  <p className="lab mb-2">Mehendi Style</p>
                  <div className="pb-chips mb-4">
                    {MEHENDI_STYLES.map((style) => (
                      <button
                        key={style}
                        type="button"
                        className={`pb-chip ${mehendiStyle === style ? 'on' : ''}`}
                        onClick={() => handleMehendiStyleSelect(style)}
                      >
                        {mehendiStyle === style ? '✓ ' : ''}
                        {style}
                      </button>
                    ))}
                  </div>

                  {isBridalMehendi && (
                    <div className="pb-smart-box mb-4">
                      <p className="pb-smart-title">
                        <Wand2 size={14} /> Bridal Mehendi Recommendation
                      </p>
                      <p className="text-[0.86rem] mb-2">
                        Bridal designs pair best with full-hand elbow coverage and matching feet
                        motifs. Quick-select below:
                      </p>
                      <div className="pb-chips">
                        <button
                          type="button"
                          className={`pb-chip ${
                            mehendiAreas.includes('Full hands up to elbow') ? 'on' : ''
                          }`}
                          onClick={() =>
                            setMehendiAreas((prev) =>
                              toggleItem(prev, 'Full hands up to elbow'),
                            )
                          }
                        >
                          {mehendiAreas.includes('Full hands up to elbow') ? '✓ ' : '+ '}
                          Full hands up to elbow
                        </button>
                        <button
                          type="button"
                          className={`pb-chip ${mehendiAreas.includes('Feet') ? 'on' : ''}`}
                          onClick={() =>
                            setMehendiAreas((prev) => toggleItem(prev, 'Feet'))
                          }
                        >
                          {mehendiAreas.includes('Feet') ? '✓ ' : '+ '}
                          Feet Mehendi
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="lab mb-2">Choose Application Area (Select multiple)</p>
                  <div className="pb-chips">
                    {MEHENDI_AREAS.map((area) => (
                      <button
                        key={area}
                        type="button"
                        className={`pb-chip ${mehendiAreas.includes(area) ? 'on' : ''}`}
                        onClick={() =>
                          setMehendiAreas((prev) => toggleItem(prev, area))
                        }
                      >
                        {mehendiAreas.includes(area) ? '✓ ' : '+ '}
                        {area}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bridal Shoots / Photography */}
              {hasShoots && (
                <div className="pb-section">
                  <div className="pb-section-head">
                    <h2 className="pb-section-title">Bridal Shoots &amp; Photography</h2>
                    <span className="lab">Coverage &amp; deliverables</span>
                  </div>

                  <p className="lab mb-2">Coverage Categories</p>
                  <div className="pb-chips mb-3">
                    {SHOOT_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`pb-chip ${shootStyles.includes(cat) ? 'on' : ''}`}
                        onClick={() =>
                          setShootStyles((prev) => toggleItem(prev, cat))
                        }
                      >
                        {shootStyles.includes(cat) ? '✓ ' : '+ '}
                        {cat}
                      </button>
                    ))}
                  </div>

                  {hasBridalFilmSelected && (
                    <div className="pb-smart-box mb-4">
                      <p className="pb-smart-title">
                        <Sparkles size={14} /> Pair with Wedding Moments?
                      </p>
                      <p className="text-[0.86rem] mb-2">
                        You selected <b>Bridal Films</b>. Would you also like candid{' '}
                        <b>Wedding Moments</b> coverage included?
                      </p>
                      <div className="pb-chips">
                        <button
                          type="button"
                          className={`pb-chip ${
                            shootStyles.includes('Wedding Moments') ? 'on' : ''
                          }`}
                          onClick={() => {
                            if (!shootStyles.includes('Wedding Moments')) {
                              setShootStyles((prev) => [...prev, 'Wedding Moments']);
                            }
                          }}
                        >
                          ✓ Yes, include Wedding Moments
                        </button>
                        <button
                          type="button"
                          className={`pb-chip ${
                            !shootStyles.includes('Wedding Moments') ? 'on' : ''
                          }`}
                          onClick={() =>
                            setShootStyles((prev) =>
                              prev.filter((item) => item !== 'Wedding Moments'),
                            )
                          }
                        >
                          Bridal Film only
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="pb-subgrid mb-3">
                    <label>
                      Number of Edited Photographs
                      <select
                        value={editedPhotos}
                        onChange={(e) => setEditedPhotos(e.target.value)}
                      >
                        {EDITED_PHOTO_COUNTS.map((cnt) => (
                          <option key={cnt} value={cnt}>
                            {cnt === 'Full Gallery' ? cnt : `${cnt} edited photos`}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <p className="lab mb-2">Additional Photoshoot Options</p>
                  <div className="pb-chips">
                    {SHOOT_EXTRAS.map((extra) => (
                      <button
                        key={extra}
                        type="button"
                        className={`pb-chip ${shootExtras.includes(extra) ? 'on' : ''}`}
                        onClick={() =>
                          setShootExtras((prev) => toggleItem(prev, extra))
                        }
                      >
                        {shootExtras.includes(extra) ? '✓ ' : '+ '}
                        {extra}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bridesmaid & Family Count */}
              {needsBridesmaidCount && (
                <div className="pb-section">
                  <div className="pb-section-head mb-2">
                    <h2 className="pb-section-title">Bridesmaids &amp; Family Count</h2>
                  </div>
                  <div className="pb-smart-box mt-0 flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="pb-smart-title mb-0">Number of Bridesmaids</p>
                      <p className="text-[0.84rem] mb-0">
                        Helps us plan artist team size and morning schedule.
                      </p>
                    </div>
                    <div className="pb-stepper">
                      <button
                        type="button"
                        aria-label="Decrease bridesmaids"
                        onClick={() => setBridesmaidCount((c) => Math.max(1, c - 1))}
                      >
                        −
                      </button>
                      <span>{bridesmaidCount}</span>
                      <button
                        type="button"
                        aria-label="Increase bridesmaids"
                        onClick={() => setBridesmaidCount((c) => Math.min(20, c + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Event & Venue Details + Bottom Action */}
          <div className="pb-section">
            <div className="pb-section-head">
              <h2 className="pb-section-title">Event Date &amp; Venue Details</h2>
            </div>
            <div className="pb-subgrid">
              <label>
                Event Date
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </label>
              <label>
                City / Venue Location
                <input
                  placeholder="e.g. Chennai / Madurai"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>
              <label className="full">
                Outfit Colours or Special Notes
                <textarea
                  rows={2}
                  placeholder="Share saree shades, inspiration notes, or timing..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
            </div>

            {errorMsg && <p className="err mt-4">{errorMsg}</p>}

            <div className="row mt-5">
              <button
                type="button"
                className="btn inline-flex items-center justify-center gap-2"
                onClick={handleSendWhatsApp}
              >
                <Check size={15} />
                {primaryCtaLabel}
              </button>
              <a
                className="btn wa inline-flex items-center justify-center gap-2"
                href={waSentUrl || enquiryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} />
                Enquire on WhatsApp
              </a>
              {mode === 'custom' && (
                <button type="button" className="btn line" onClick={handleReset}>
                  Reset Selections
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
