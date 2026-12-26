import { useState } from 'react';
import {
  Palette,
  Shirt,
  Sparkles,
  ShoppingCart,
  Check,
  RotateCw,
  Layers,
  Ruler,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import JerseyPreviewSVG from './JerseyPreviewSVG';
import { useShop } from '../context/shopStore';
import {
  VIEWPORT_CONFIG,
  staggerContainer,
  fadeInUp,
  lineExpand,
  EASE_EDITORIAL,
  SPRING_SNAPPY,
} from '../motion/variants';

const BASE_COLORS = [
  { name: 'Obsidian Black', hex: '#141619' },
  { name: 'Royal Blue', hex: '#1769E8' },
  { name: 'Crimson Red', hex: '#B91C1C' },
  { name: 'Sky Blue', hex: '#5BA4E5' },
  { name: 'Optic White', hex: '#EFEFEF' },
  { name: 'Emerald', hex: '#047857' },
  { name: 'Gold Yellow', hex: '#FFD629' },
  { name: 'Midnight Navy', hex: '#1E293B' },
  { name: 'Violet', hex: '#6D28D9' },
];

const ACCENT_COLORS = [
  { name: 'Juujee Yellow', hex: '#FFD629' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Electric Blue', hex: '#1769E8' },
  { name: 'Jet Black', hex: '#101113' },
  { name: 'Crimson', hex: '#DC2626' },
  { name: 'Mint Ice', hex: '#34D399' },
];

const PRESETS = [
  {
    name: 'Juujee Gold',
    baseColor: '#141619',
    accentColor: '#FFD629',
    textColor: '#FFFFFF',
    pattern: 'panels',
    collar: 'vneck',
  },
  {
    name: 'Albiceleste',
    baseColor: '#EFEFEF',
    accentColor: '#5BA4E5',
    textColor: '#101113',
    pattern: 'stripes',
    collar: 'vneck',
  },
  {
    name: 'Crimson 18',
    baseColor: '#991B1B',
    accentColor: '#FFD629',
    textColor: '#FFFFFF',
    pattern: 'solid',
    collar: 'crew',
  },
  {
    name: 'Royal Sash',
    baseColor: '#1769E8',
    accentColor: '#FFFFFF',
    textColor: '#FFFFFF',
    pattern: 'sash',
    collar: 'polo',
  },
];

const PATTERNS = [
  { id: 'solid', label: 'Solid Pro' },
  { id: 'stripes', label: 'Vertical Stripes' },
  { id: 'sash', label: 'Diagonal Sash' },
  { id: 'hoops', label: 'Classic Hoops' },
  { id: 'panels', label: 'Side Panels' },
];

const COLLARS = [
  { id: 'crew', label: 'Crew Neck' },
  { id: 'vneck', label: 'V-Neck' },
  { id: 'polo', label: 'Polo Collar' },
];

const FABRICS = [
  { id: 'aero-180', label: '180 GSM Aero-Mesh', extra: 0, note: 'Breathable Quick-Dry' },
  { id: 'jacquard-220', label: '220 GSM Pro Jacquard', extra: 150, note: 'Match Grade Texture' },
];

const SLEEVES = [
  { id: 'half', label: 'Half Sleeve', extra: 0 },
  { id: 'full', label: 'Full Sleeve', extra: 150 },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function JerseyCustomizer() {
  const { addToCart, setIsCartOpen } = useShop();

  const [view, setView] = useState('back');
  const [baseColor, setBaseColor] = useState('#141619');
  const [accentColor, setAccentColor] = useState('#FFD629');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [pattern, setPattern] = useState('panels');
  const [collar, setCollar] = useState('vneck');
  const [sleeve, setSleeve] = useState('half');
  const [fabric, setFabric] = useState('aero-180');
  const [crest, setCrest] = useState('crown');
  const [playerName, setPlayerName] = useState('JUUJEE');
  const [jerseyNumber, setJerseyNumber] = useState('10');
  const [size, setSize] = useState('L');
  const [justAdded, setJustAdded] = useState(false);

  const selectedFabric = FABRICS.find((f) => f.id === fabric) || FABRICS[0];
  const selectedSleeve = SLEEVES.find((s) => s.id === sleeve) || SLEEVES[0];
  const basePrice = 1199;
  const totalPrice = basePrice + selectedFabric.extra + selectedSleeve.extra;
  const originalPrice = totalPrice + 400;

  const applyPreset = (preset) => {
    setBaseColor(preset.baseColor);
    setAccentColor(preset.accentColor);
    setTextColor(preset.textColor);
    setPattern(preset.pattern);
    setCollar(preset.collar);
  };

  const handleBaseColorPick = (hex) => {
    setBaseColor(hex);
    // Automatically keep text readable when picking light colors
    const lightHexes = ['#EFEFEF', '#FFD629', '#FFFFFF'];
    setTextColor(lightHexes.includes(hex.toUpperCase()) ? '#101113' : '#FFFFFF');
  };

  const customSpecs = {
    baseColor,
    accentColor,
    textColor,
    pattern,
    collar,
    sleeve,
    crest,
    playerName: playerName.trim() || 'JUUJEE',
    jerseyNumber: jerseyNumber.trim() || '10',
    fabricLabel: selectedFabric.label,
  };

  const specSummary = `${customSpecs.playerName} #${customSpecs.jerseyNumber} • ${
    PATTERNS.find((p) => p.id === pattern)?.label
  } • ${COLLARS.find((c) => c.id === collar)?.label} • ${selectedSleeve.label} • ${
    selectedFabric.label
  }`;

  const handleAddCustomJersey = () => {
    addToCart(
      {
        id: 'custom-studio-jersey',
        name: 'Custom Studio Jersey',
        price: totalPrice,
        originalPrice,
        image: '/assets/prod-argentina-jersey.jpg',
      },
      {
        size,
        quantity: 1,
        customText: specSummary,
        customSpecs,
      }
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const whatsappCustomLink = `https://wa.me/916379618281?text=${encodeURIComponent(
    `Hi Juujee Outlets! I designed a Custom Studio Jersey:\n• Base Color: ${baseColor}\n• Accent Color: ${accentColor}\n• Text Color: ${textColor}\n• Pattern: ${pattern}\n• Collar: ${collar}\n• Sleeve: ${selectedSleeve.label}\n• Fabric: ${selectedFabric.label}\n• Name & Number: ${customSpecs.playerName} #${customSpecs.jerseyNumber}\n• Size: ${size}\n• Price: ₹${totalPrice.toLocaleString('en-IN')}`
  )}`;

  return (
    <section id="customise" className="bg-[#101113] py-10 sm:py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.08, 0)}
          className="flex flex-col items-center text-center mb-8 sm:mb-10"
        >
          <div className="w-full flex items-center justify-center gap-4 sm:gap-6">
            <motion.div
              variants={lineExpand}
              style={{ transformOrigin: 'right center' }}
              className="h-px flex-1 max-w-[120px] sm:max-w-[240px] bg-white/15"
            />
            <motion.span
              variants={fadeInUp}
              className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FFD629]"
            >
              CUSTOM JERSEY STUDIO
            </motion.span>
            <motion.div
              variants={lineExpand}
              style={{ transformOrigin: 'left center' }}
              className="h-px flex-1 max-w-[120px] sm:max-w-[240px] bg-white/15"
            />
          </div>

          <motion.h2
            variants={fadeInUp}
            className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight"
          >
            Design Your Custom Jersey Live
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-1.5 text-sm text-white/65 max-w-2xl"
          >
            Switch jersey colours, stripes, collar, fabric weight, player name &amp; number in
            real time—crafted with zero-fade sublimation.
          </motion.p>
        </motion.div>

        {/* Studio Split Panel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainer(0.1, 0.06)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch bg-[#16181C] border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl"
        >
          {/* Left Column: Live Interactive Preview */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-5 flex flex-col justify-between bg-[#101113] border border-white/10 rounded-2xl p-5 sm:p-6"
          >
            {/* Top Controls: Front/Back + Quick Presets */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-full bg-[#1B1D20] p-1 border border-white/10">
                {['front', 'back'].map((side) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setView(side)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                      view === side
                        ? 'bg-[#FFD629] text-[#101113]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {side} View
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setView((prev) => (prev === 'front' ? 'back' : 'front'))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#FFD629] cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Flip</span>
              </button>
            </div>

            {/* Live Color-Changing SVG Jersey */}
            <div className="relative my-4 flex items-center justify-center min-h-[290px] sm:min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, scale: 0.94, rotateY: view === 'back' ? 18 : -18 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="w-full max-w-[310px] aspect-square"
                >
                  <JerseyPreviewSVG
                    baseColor={baseColor}
                    accentColor={accentColor}
                    textColor={textColor}
                    pattern={pattern}
                    collar={collar}
                    sleeve={sleeve}
                    view={view}
                    playerName={playerName}
                    jerseyNumber={jerseyNumber}
                    crest={crest}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick Pro Presets */}
            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-white/55">
                <span>Quick Team Themes</span>
                <span className="text-[#FFD629]">{selectedFabric.label}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#1B1D20] hover:bg-[#24272C] border border-white/10 text-left text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${preset.baseColor} 55%, ${preset.accentColor} 55%)`,
                      }}
                    />
                    <span className="truncate">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full Properties & Custom Controls */}
          <motion.div variants={fadeInUp} className="lg:col-span-7 flex flex-col justify-between space-y-5">
            {/* Row 1: Primary Body Color & Accent/Stripe Color */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Base Color */}
              <div className="bg-[#1B1D20] border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                    <Palette className="w-4 h-4 text-[#FFD629]" />
                    <span>Body Color</span>
                  </span>
                  <span className="text-[11px] font-mono text-white/55 uppercase">{baseColor}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {BASE_COLORS.map((color) => {
                    const active = baseColor.toLowerCase() === color.hex.toLowerCase();
                    return (
                      <button
                        key={color.hex}
                        type="button"
                        title={color.name}
                        aria-label={`Select body color ${color.name}`}
                        onClick={() => handleBaseColorPick(color.hex)}
                        className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                          active
                            ? 'scale-115 ring-2 ring-[#FFD629] ring-offset-2 ring-offset-[#1B1D20] border-white'
                            : 'border-white/25 hover:scale-110'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}

                  <label
                    title="Custom body color picker"
                    className="w-7 h-7 rounded-full border border-dashed border-white/40 flex items-center justify-center text-[10px] font-bold text-white/75 hover:border-[#FFD629] cursor-pointer overflow-hidden relative"
                  >
                    +
                    <input
                      type="color"
                      value={baseColor}
                      onChange={(e) => handleBaseColorPick(e.target.value)}
                      aria-label="Pick custom jersey body color"
                      className="opacity-0 absolute inset-0 cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Accent / Trim Color */}
              <div className="bg-[#1B1D20] border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                    <Sparkles className="w-4 h-4 text-[#FFD629]" />
                    <span>Trim &amp; Stripe Color</span>
                  </span>
                  <span className="text-[11px] font-mono text-white/55 uppercase">
                    {accentColor}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_COLORS.map((color) => {
                    const active = accentColor.toLowerCase() === color.hex.toLowerCase();
                    return (
                      <button
                        key={color.hex}
                        type="button"
                        title={color.name}
                        aria-label={`Select accent color ${color.name}`}
                        onClick={() => setAccentColor(color.hex)}
                        className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                          active
                            ? 'scale-115 ring-2 ring-[#FFD629] ring-offset-2 ring-offset-[#1B1D20] border-white'
                            : 'border-white/25 hover:scale-110'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}

                  <label
                    title="Custom accent color picker"
                    className="w-7 h-7 rounded-full border border-dashed border-white/40 flex items-center justify-center text-[10px] font-bold text-white/75 hover:border-[#FFD629] cursor-pointer overflow-hidden relative"
                  >
                    +
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      aria-label="Pick custom jersey accent color"
                      className="opacity-0 absolute inset-0 cursor-pointer"
                    />
                  </label>
                </div>

                {/* Number/Name Text Contrast Color */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white/65">Name/Number Color</span>
                  <div className="flex items-center gap-1.5">
                    {['#FFFFFF', '#FFD629', '#101113', '#1769E8'].map((tc) => (
                      <button
                        key={tc}
                        type="button"
                        aria-label={`Text color ${tc}`}
                        onClick={() => setTextColor(tc)}
                        className={`w-5 h-5 rounded-full border cursor-pointer ${
                          textColor.toUpperCase() === tc
                            ? 'ring-2 ring-[#FFD629] border-white'
                            : 'border-white/30'
                        }`}
                        style={{ backgroundColor: tc }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Pattern & Collar Styles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/75 mb-2">
                  <Layers className="w-3.5 h-3.5 text-[#FFD629]" />
                  <span>Jersey Pattern</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PATTERNS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPattern(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        pattern === item.id
                          ? 'bg-[#FFD629] text-[#101113]'
                          : 'bg-[#1B1D20] text-white/80 hover:text-white border border-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/75 mb-2">
                  <Shirt className="w-3.5 h-3.5 text-[#FFD629]" />
                  <span>Collar &amp; Crest</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {COLLARS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCollar(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        collar === item.id
                          ? 'bg-[#1769E8] text-white'
                          : 'bg-[#1B1D20] text-white/80 hover:text-white border border-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setCrest((prev) =>
                        prev === 'crown' ? 'juujee' : prev === 'juujee' ? 'none' : 'crown'
                      )
                    }
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#1B1D20] text-[#FFD629] border border-[#FFD629]/30 hover:border-[#FFD629] cursor-pointer"
                  >
                    Crest: {crest === 'crown' ? 'Crown' : crest === 'juujee' ? 'J Badge' : 'None'}
                  </button>
                </div>
              </div>
            </div>

            {/* Row 3: Player Name, Jersey Number, Sleeve & Fabric */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              <div className="sm:col-span-5">
                <label
                  htmlFor="jersey-player-name"
                  className="block text-xs font-bold uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Player / Squad Name
                </label>
                <input
                  id="jersey-player-name"
                  type="text"
                  maxLength={12}
                  value={playerName}
                  onChange={(e) => {
                    setPlayerName(e.target.value.toUpperCase());
                    if (view !== 'back') setView('back');
                  }}
                  placeholder="E.g. JUUJEE"
                  className="w-full bg-[#101113] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm font-bold uppercase tracking-wider text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFD629]"
                />
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="jersey-number"
                  className="block text-xs font-bold uppercase tracking-wider text-white/75 mb-1.5"
                >
                  Jersey No.
                </label>
                <input
                  id="jersey-number"
                  type="text"
                  maxLength={2}
                  value={jerseyNumber}
                  onChange={(e) => setJerseyNumber(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="10"
                  className="w-full bg-[#101113] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-center text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFD629]"
                />
              </div>

              <div className="sm:col-span-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-white/75 mb-1.5">
                  Sleeve Length
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SLEEVES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSleeve(s.id)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        sleeve === s.id
                          ? 'bg-[#FFD629] text-[#101113]'
                          : 'bg-[#101113] text-white/75 border border-white/15 hover:text-white'
                      }`}
                    >
                      {s.id === 'half' ? 'Half' : 'Full +₹150'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 4: Fabric Properties & Size Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-7">
                <span className="block text-xs font-bold uppercase tracking-wider text-white/75 mb-2">
                  Fabric Quality
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {FABRICS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFabric(f.id)}
                      className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        fabric === f.id
                          ? 'bg-[#1769E8]/15 border-[#1769E8] text-white'
                          : 'bg-[#101113] border-white/10 text-white/75 hover:border-white/25'
                      }`}
                    >
                      <div className="text-xs font-bold">
                        {f.label} {f.extra > 0 && <span className="text-[#FFD629]">+₹{f.extra}</span>}
                      </div>
                      <div className="text-[11px] text-white/55 mt-0.5">{f.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-5">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/75 mb-2">
                  <Ruler className="w-3.5 h-3.5 text-[#FFD629]" />
                  <span>Size ({size})</span>
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                        size === s
                          ? 'bg-[#FFD629] text-[#101113]'
                          : 'bg-[#101113] text-white/80 border border-white/10 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Summary Bar + Cart / WhatsApp CTAs */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-white/55">Customised Price (Incl. Printing)</div>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#FFD629]">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-white/40 line-through">
                    ₹{originalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  type="button"
                  onClick={handleAddCustomJersey}
                  className={`px-6 py-3 rounded-full font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer shadow-lg ${
                    justAdded
                      ? 'bg-[#1769E8] text-white'
                      : 'bg-[#FFD629] hover:bg-[#ffe15c] text-[#101113]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added Custom Kit</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add Custom Jersey</span>
                    </>
                  )}
                </motion.button>

                {justAdded ? (
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="px-5 py-3 rounded-full bg-white text-[#101113] font-bold text-xs sm:text-sm hover:bg-neutral-100 cursor-pointer"
                  >
                    View Cart
                  </button>
                ) : (
                  <a
                    href={whatsappCustomLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-full bg-white hover:bg-neutral-100 text-[#101113] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                    <span>Team Bulk Order</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
