import React, { useState, useEffect, useId } from 'react';
import { Calculator, CheckCircle2, DollarSign, Users, Calendar, Sparkles } from 'lucide-react';
import { submitWeb3Form } from '../lib/web3forms';
import { EXTRA_CHARGES, STYLE_BANDS } from '../data/cateringCosts';
import { SEO } from '../routes';
import { companyForEstimate, companyPath } from '../data/companyPages';
import { formatPrice } from './VendorDetails';

interface CostEstimatorProps {
  onNavigate: (view: string) => void;
}

const GUEST_MIN = 10;
const GUEST_MAX = 2000;

const formatTotal = (amount: number) => {
  const rounded = Math.round(amount * 100) / 100;
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
};

/** Clamp a guest count into the range the estimate supports. */
const clampGuestCount = (raw: string | number): number => {
  const parsed = typeof raw === 'number' ? Math.trunc(raw) : Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return GUEST_MIN;
  return Math.min(GUEST_MAX, Math.max(GUEST_MIN, parsed));
};

/** Percent range for a fee, read from the cost data so this note cannot drift from it. */
const feeRange = (label: string, fallback: string): string => {
  const detail = EXTRA_CHARGES.find((charge) => charge.label === label)?.detail ?? '';
  const match = detail.match(/(\d+)% to (\d+)%/);
  return match ? `${match[1]}-${match[2]}%` : fallback;
};

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onNavigate }) => {
  const eventTypeId = useId();
  const guestsId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const dateId = useId();

  const [rateOption, setRateOption] = useState('35');
  const [eventTypeLabel, setEventTypeLabel] = useState<string>('Corporate Event ($35/guest)');
  const [vendorRate, setVendorRate] = useState<ReturnType<typeof companyForEstimate>>(null);
  const usingVendorRate = rateOption === 'vendor' && vendorRate !== null;
  const rate = usingVendorRate ? vendorRate.price.amount : Number(rateOption);
  const vendorLabel = vendorRate ? `${vendorRate.company.name} (${formatPrice(vendorRate.price)})` : '';

  // Resolve the company from the shared data, never a price from the URL.
  // This runs after hydration: the default markup still matches the static homepage.
  useEffect(() => {
    const selection = companyForEstimate(new URLSearchParams(window.location.search).get('caterer'));
    if (!selection) return;
    setVendorRate(selection);
    setRateOption('vendor');
    setEventTypeLabel(`${selection.company.name} (${formatPrice(selection.price)})`);
  }, []);
  const [guestInput, setGuestInput] = useState<string>('50');

  // Add-ons
  const [includeStaff, setIncludeStaff] = useState<boolean>(false);
  const [includeBar, setIncludeBar] = useState<boolean>(false);
  const [includeRentals, setIncludeRentals] = useState<boolean>(false);

  // Optional percentage fees, off by default. Service charge and gratuity use
  // the published ranges on the cost page; sales tax depends on the delivery
  // address, so the rate is entered by the user rather than assumed.
  const [includeServiceCharge, setIncludeServiceCharge] = useState<boolean>(false);
  const [includeGratuity, setIncludeGratuity] = useState<boolean>(false);
  const [includeTax, setIncludeTax] = useState<boolean>(false);
  const [taxRateInput, setTaxRateInput] = useState<string>('');
  const taxRate = Math.min(20, Math.max(0, Number.parseFloat(taxRateInput) || 0));

  // Quote form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // The estimate always runs on a clamped count, so the total and the guest count it is based on cannot disagree.
  const guests = clampGuestCount(guestInput);

  // Rates
  const baseFoodTotal = rate * guests;
  // What each enhancement costs at this guest count, whether or not it is switched on.
  // The label shows the price so an unchecked box never reads as "free"; only the
  // checked ones are added to the total.
  const staffPrice = Math.max(1, Math.ceil(guests / 35)) * 250;
  const barPrice = guests * 12;
  const rentalsPrice = guests * 8;
  const staffEstimate = includeStaff ? staffPrice : 0;
  const barEstimate = includeBar ? barPrice : 0;
  const rentalsEstimate = includeRentals ? rentalsPrice : 0;
  const addOnTotal = staffEstimate + barEstimate + rentalsEstimate;
  const subtotal = baseFoodTotal + addOnTotal;

  // Low / mid / high planning range. Mid is the existing single-rate estimate;
  // low and high come from the published per-guest band for the closest
  // service style, so the range is traceable to the cost page. A listed
  // caterer's own published rate is a single figure, so its range collapses
  // to that rate and only the optional fees move it.
  const bandId =
    rateOption === '25' ? 'taco-bar' : rateOption === '65' ? 'buffet' : rateOption === '45' ? 'buffet' : 'drop-off';
  const band = STYLE_BANDS.find((entry) => entry.id === bandId);
  const lowRate = usingVendorRate || !band ? rate : band.low;
  const highRate = usingVendorRate || !band ? rate : band.high;

  const feeMultiplier = (servicePct: number, gratuityPct: number): number =>
    1 +
    (includeServiceCharge ? servicePct / 100 : 0) +
    (includeGratuity ? gratuityPct / 100 : 0) +
    (includeTax ? taxRate / 100 : 0);
  const rangeLow = (lowRate * guests + addOnTotal) * feeMultiplier(18, 15);
  const rangeHigh = (highRate * guests + addOnTotal) * feeMultiplier(22, 20);
  const grandTotal = subtotal * feeMultiplier(20, 17.5);

  const handleEventTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRateOption(e.target.value);
    const selectedOption = e.target.options[e.target.selectedIndex].text;
    setEventTypeLabel(selectedOption);
  };

  const handleGuestCountChange = (val: number) => {
    setGuestInput(String(clampGuestCount(val)));
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const addOns =
      [
        includeStaff && 'waitstaff',
        includeBar && 'bar service',
        includeRentals && 'rentals',
        includeServiceCharge && 'service charge (est.)',
        includeGratuity && 'gratuity (est.)',
        includeTax && `sales tax ${taxRate}% (est.)`,
      ]
        .filter(Boolean)
        .join(', ') || 'none';

    const result = await submitWeb3Form({
      subject: `Estimate request: ${guests} guests, ${eventTypeLabel} - Los Angeles Catering Experts`,
      from_name: 'Los Angeles Catering Experts estimator',
      name,
      email,
      phone,
      event_date: eventDate || 'not provided',
      event_type: eventTypeLabel,
      guest_count: String(guests),
      estimated_total: `$${formatTotal(rangeLow)} to $${formatTotal(rangeHigh)} (mid $${formatTotal(grandTotal)})`,
      add_ons: addOns,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-xl mx-auto">
      {/* Header bar */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-6 py-5 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Calculator className="w-5 h-5 text-amber-200" />
          <h2 className="text-xl font-bold tracking-tight">LA Catering Cost Estimator</h2>
        </div>
        <p className="text-amber-100 text-xs">
          Instant transparent planning estimate for Greater Los Angeles events
        </p>
      </div>

      <div className="p-6">
        {/* Event Type Select */}
        <div className="mb-5">
          <label htmlFor={eventTypeId} className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
            Event Type & Service Style
          </label>
          <select
            id={eventTypeId}
            value={rateOption}
            onChange={handleEventTypeChange}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
          >
            {vendorRate && <option value="vendor">{vendorLabel}</option>}
            <option value="35">Corporate Event ($35/guest)</option>
            <option value="65">Wedding Reception ($65/guest)</option>
            <option value="45">Private Party ($45/guest)</option>
            <option value="25">Taco Bar / Casual ($25/guest)</option>
          </select>
          {usingVendorRate && (
            <p className="mt-2 text-xs leading-relaxed text-gray-700">
              Planning estimate using the rate listed for{' '}
              <a href={companyPath(vendorRate.company)} className="font-semibold text-amber-800 underline">{vendorRate.company.name}</a>.
              {vendorRate.price.note && ` Published terms: ${vendorRate.price.note}.`}{' '}
              Confirm current pricing and guest minimums with the caterer.
            </p>
          )}
        </div>

        {/* Guest Count */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor={guestsId} className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Number of Guests
            </label>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-sm">
              Min. 10 guests
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input
                id={guestsId}
                type="number"
                min={GUEST_MIN}
                max={GUEST_MAX}
                value={guestInput}
                onChange={(e) => setGuestInput(e.target.value)}
                onBlur={() => setGuestInput(String(guests))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-base font-semibold text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden pl-10"
              />
              <Users className="w-4 h-4 text-gray-400 absolute left-3.5 top-4" />
            </div>
            {/* Quick Guest Count Buttons */}
            <div className="flex gap-1.5 flex-wrap">
              {[25, 50, 100, 150].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleGuestCountChange(num)}
                  className={`px-2.5 py-2 text-xs font-semibold rounded-lg border transition ${
                    guests === num
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Add-ons */}
        <div className="mb-6 pt-3 border-t border-gray-100">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Optional Event Enhancements (LA Average)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeStaff ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeStaff}
                onChange={(e) => setIncludeStaff(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span>Waitstaff (+${staffPrice})</span>
            </label>
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeBar ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeBar}
                onChange={(e) => setIncludeBar(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span>Bar Setup (+${barPrice})</span>
            </label>
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeRentals ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeRentals}
                onChange={(e) => setIncludeRentals(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span>Rentals (+${rentalsPrice})</span>
            </label>
          </div>
        </div>

        {/* Optional percentage fees */}
        <div className="mb-6 pt-3 border-t border-gray-100">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Optional fees on top (estimates, off by default)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeServiceCharge ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeServiceCharge}
                onChange={(e) => setIncludeServiceCharge(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span>Service charge (est. {feeRange('Service charge', '18-22%')})</span>
            </label>
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeGratuity ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeGratuity}
                onChange={(e) => setIncludeGratuity(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span>Gratuity (est. {feeRange('Gratuity', '15-20%')})</span>
            </label>
            <label className={`flex items-center p-2 rounded-lg border text-xs cursor-pointer transition ${includeTax ? 'bg-amber-50 border-amber-300 text-amber-900 font-semibold' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
              <input
                type="checkbox"
                checked={includeTax}
                onChange={(e) => setIncludeTax(e.target.checked)}
                className="mr-2 accent-amber-600"
              />
              <span className="flex items-center gap-1">
                Sales tax (est.)
                <input
                  type="number"
                  min={0}
                  max={20}
                  step="0.01"
                  value={taxRateInput}
                  onChange={(e) => setTaxRateInput(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="%"
                  aria-label="Sales tax rate percent for the delivery address"
                  className="w-16 px-1.5 py-0.5 bg-white border border-gray-300 rounded text-xs text-gray-900"
                />
                %
              </span>
            </label>
          </div>
          <p className="text-[11px] text-gray-500 mt-2 leading-tight">
            Service charge and gratuity are estimated from the published ranges and may be bundled into one line on a
            real quote, so switch on only the lines your quote actually carries. The sales tax rate depends on the
            delivery address; enter the rate for your city.
          </p>
        </div>

        {/* Price Result Box */}
        <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-5 text-center mb-6 shadow-inner">
          <div className="text-xs uppercase font-bold text-amber-900 tracking-wider">
            Estimated Planning Range:
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-amber-800 my-1 tracking-tight">
            ${formatTotal(rangeLow)} &ndash; ${formatTotal(rangeHigh)}
          </div>
          <div className="text-xs text-amber-900 font-medium">
            Mid estimate ${formatTotal(grandTotal)} &bull; ≈ ${(grandTotal / guests).toFixed(2)} per guest &bull; {guests} guests
          </div>
          <p className="text-[11px] text-gray-500 mt-1 leading-tight">
            {usingVendorRate
              ? 'Range reflects the optional fees only, on the caterer’s published rate.'
              : `Low and high use the published ${band ? band.style.toLowerCase() : 'service style'} bracket of $${lowRate} to $${highRate} per guest; mid uses the selected rate.`}
          </p>
          <p className="text-[11px] text-gray-500 mt-2 italic leading-tight">
            This is an estimate for budgeting. Final quotes vary by menu customization, venue kitchen access, and travel distance across LA.
          </p>
          <p className="text-[11px] text-gray-500 mt-1 leading-tight">
            {includeServiceCharge || includeGratuity || includeTax
              ? 'Includes only the optional fees switched on above, as estimates. '
              : `Excludes Los Angeles sales tax, a service charge of roughly ${feeRange('Service charge', '18-22%')}, and gratuity of roughly ${feeRange('Gratuity', '15-20%')}. `}
            <a
              href={viewPath('catering-costs')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catering-costs');
              }}
              className="text-amber-700 underline font-medium"
            >
              See the full cost breakdown
            </a>
          </p>
        </div>

        {/* Inquiry / Quote Request Form */}
        {!submitted ? (
          <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Send This Estimate To Us
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor={nameId} className="block text-xs font-medium text-gray-700 mb-1">
                  Your Full Name
                </label>
                <input
                  id={nameId}
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor={phoneId} className="block text-xs font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  id={phoneId}
                  type="tel"
                  required
                  placeholder="(310) 555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor={emailId} className="block text-xs font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  id={emailId}
                  type="email"
                  required
                  placeholder="sarah@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor={dateId} className="block text-xs font-medium text-gray-700 mb-1">
                  Estimated Event Date
                </label>
                <div className="relative">
                  <input
                    id={dateId}
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  />
                  <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gray-900 hover:bg-gray-800 transition shadow-sm text-sm cursor-pointer flex items-center justify-center gap-2 mt-4"
            >
              <DollarSign className="w-4 h-4 text-amber-400" />
              {isSubmitting ? 'Sending...' : 'Send My Estimate & Contact Details'}
            </button>

            <p className="text-[10px] text-gray-500 text-center leading-relaxed mt-2">
              By sending this request you agree to our{' '}
              <a
                href="/terms"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('terms');
                }}
                className="text-amber-700 underline font-medium"
              >
                Terms
              </a>{' '}
              and{' '}
              <a
                href="/privacy"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('privacy');
                }}
                className="text-amber-700 underline font-medium"
              >
                Privacy Policy
              </a>
              . You may opt out anytime at our{' '}
              <a
                href="/do-not-sell"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('do-not-sell');
                }}
                className="text-amber-700 underline font-medium"
              >
                opt-out page
              </a>
              .
            </p>
          </form>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
            <h4 className="text-base font-bold text-gray-900 mb-1">
              Estimate Sent
            </h4>
            <p className="text-xs text-gray-600 mb-4 max-w-sm mx-auto">
              Your estimate of <strong>${formatTotal(grandTotal)}</strong> for{' '}
              <strong>{guests} guests</strong> ({eventTypeLabel}) and your contact details were sent to Los Angeles
              Catering Experts, and a reply goes to <strong>{email}</strong>. Nothing was booked and no payment was
              taken. The directory lists caterers you contact directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <button
                onClick={() => onNavigate('companies')}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition"
              >
                Browse Catering Companies Now
              </button>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold transition"
              >
                Recalculate
              </button>
            </div>
          </div>
        )}

        {/* Link to browse companies */}
        <div className="text-center mt-5 pt-4 border-t border-gray-100">
          <button
            onClick={() => onNavigate('companies')}
            className="text-xs text-amber-700 hover:text-amber-800 font-semibold inline-flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Browse all Los Angeles catering companies directory &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
