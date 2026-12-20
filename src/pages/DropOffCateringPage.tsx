import React from 'react';
import { ArrowLeft, ExternalLink, MapPin, Phone } from 'lucide-react';
import { ALL_COMPANIES } from '../data/companiesDirectory';
import { PriceTag } from '../components/VendorDetails';
import { companyLink } from '../lib/companyLink';

interface DropOffCateringPageProps {
  onNavigate: (view: string) => void;
}

const GUEST_COUNTS = [20, 30, 50, 100];

const money = (value: number) => `$${value.toLocaleString('en-US')}`;

const QUESTIONS = [
  'What is the minimum order, and is it a guest count, a dollar minimum, or both?',
  'What does delivery cost to our address, and how wide is the delivery window?',
  'Is setup included, or is the food simply handed over at the door?',
  'How is the food packed, and how long will it stay at a safe serving temperature?',
  'Are plates, cutlery, napkins and serving utensils included or an extra charge?',
  'Can vegetarian, vegan and gluten-free meals be labeled separately?',
  'How much notice do you need, and when is the final headcount due?',
  'What is the cancellation policy if the event moves or is called off?',
];

const COMPARISON = [
  {
    label: 'Staff at the event',
    dropOff: 'No staff stay. The driver delivers and leaves.',
    fullService: 'Servers, bartenders or a chef stay for the event.',
  },
  {
    label: 'Setup and serving',
    dropOff: 'You set out the trays or hand out the boxes yourself.',
    fullService: 'The caterer sets up, serves and refills stations.',
  },
  {
    label: 'Cleanup',
    dropOff: 'You clear plates and leftovers.',
    fullService: 'Cleanup and trash removal are usually included.',
  },
  {
    label: 'Rentals',
    dropOff: 'Usually disposable trays and utensils, or your own.',
    fullService: 'Tables, linens, china and glassware can be arranged.',
  },
  {
    label: 'Typical cost',
    dropOff: 'Lower, because you are paying for food and delivery only.',
    fullService: 'Higher, because labor and rentals are added to the food.',
  },
  {
    label: 'Best for',
    dropOff: 'Office lunches, meetings, casual parties and open houses.',
    fullService: 'Weddings and events where guests should not serve themselves.',
  },
];

export const DropOffCateringPage: React.FC<DropOffCateringPageProps> = ({ onNavigate }) => {
  const dropOffCompanies = ALL_COMPANIES.filter((company) => {
    const description = company.description?.toLowerCase() ?? '';
    return description.includes('drop-off') || description.includes('boxed lunch');
  });

  const go = (view: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(view);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to home
      </button>

      <header className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">
          Los Angeles catering guide
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Drop-Off Catering in Los Angeles
        </h1>
        <p className="text-base text-gray-700 leading-relaxed max-w-3xl">
          Drop-off catering is the simplest way to feed a group in Los Angeles: a local caterer
          prepares the food, delivers it ready to serve, and leaves. There are no servers to
          schedule and no rental order to manage, which makes it a good fit for office lunches,
          team meetings, casual parties and open houses. This page explains what drop-off
          catering includes, what it costs, and which local caterers mention it.
        </p>
        <p className="text-sm text-gray-500 mt-3">
          Directory and price information last reviewed: December 20, 2026.
        </p>
      </header>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">What drop-off catering is</h2>
        <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
          <p>
            With drop-off catering, the food arrives in trays, pans or individual boxes, ready
            to eat. Depending on the caterer, the driver may set the trays out on a table for
            you or simply hand everything over at the door. After that, serving and cleanup are
            yours: guests help themselves from a buffet line, or each person takes a boxed
            lunch with their name or meal choice on it.
          </p>
          <p>
            Boxed lunches are the individual version of the same idea. Each box usually holds a
            sandwich or salad, a side and something sweet, which makes headcounts and dietary
            requests easy to manage. Tray and pan drop-off suits a shared buffet, while boxed
            meals suit meetings where people eat at their desks or take food to go.
          </p>
          <p>
            What drop-off catering does not include is people. Nobody stays to carve, refill
            trays, pour drinks or clear plates, and hot food has a limited window before it
            needs reheating. If your event runs for hours or guests expect to be served, look at
            full-service catering instead.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          What drop-off catering costs in Los Angeles
        </h2>
        <div className="space-y-3 text-sm text-gray-700 leading-relaxed mb-6">
          <p>
            Published drop-off prices in our directory run from $12 to $48 per person, and many
            menus fall in the $18-$35 per person range. Simple sandwich and salad trays sit at
            the low end, while hot entrees, premium proteins and individually boxed meals sit
            higher. These are published prices, not quotes: the caterer confirms the final
            price for your menu, date and delivery address.
          </p>
          <p>
            The table below multiplies those per-person ranges by common guest counts so you can
            budget before you call. Delivery fees, tax, tip, drinks, dessert and disposable
            plates or utensils are extra unless the menu says they are included.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2 pr-4 font-semibold">Guests</th>
                <th className="py-2 pr-4 font-semibold">At $18-$35 per person</th>
                <th className="py-2 font-semibold">Full published range ($12-$48)</th>
              </tr>
            </thead>
            <tbody>
              {GUEST_COUNTS.map((guests) => (
                <tr key={guests} className="border-b border-gray-100 text-gray-800">
                  <td className="py-2 pr-4 font-semibold">{guests} guests</td>
                  <td className="py-2 pr-4">
                    {money(guests * 18)}-{money(guests * 35)}
                  </td>
                  <td className="py-2">
                    {money(guests * 12)}-{money(guests * 48)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed mt-6">
          Minimum orders matter at small sizes. Many caterers set a minimum guest count or a
          minimum order value for delivery, so a 20-guest order can cost more per person than
          the menu price suggests. For a wider view of local prices, see our{' '}
          <a href="/catering-costs" onClick={go('catering-costs')} className="text-brand-600 underline">
            Los Angeles catering costs guide
          </a>
          .
        </p>
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Drop-off vs. full-service catering
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6">
          The food can be identical; the difference is how much of the event the caterer handles
          for you. Choose drop-off when the meal is the point and the setting is casual. Choose
          full service when timing, presentation and cleanup need to be someone else's job.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2 pr-4 font-semibold"></th>
                <th className="py-2 pr-4 font-semibold">Drop-off</th>
                <th className="py-2 font-semibold">Full service</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-gray-100 align-top">
                  <td className="py-2 pr-4 font-semibold text-gray-900">{row.label}</td>
                  <td className="py-2 pr-4 text-gray-700">{row.dropOff}</td>
                  <td className="py-2 text-gray-700">{row.fullService}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Los Angeles caterers that mention drop-off or boxed lunches
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          These listings come from our directory of Los Angeles caterers. Each one mentions
          drop-off catering or boxed lunches in its description. Menus, minimums and delivery
          areas change, so confirm the details on the caterer's own website before you order.
        </p>
        {dropOffCompanies.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {dropOffCompanies.map((company) => (
              <article
                key={company.id}
                className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-3"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900">{company.name}</h3>
                  <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" /> {company.area}
                  </p>
                </div>
                {company.description && (
                  <p className="text-sm text-gray-700 leading-relaxed">{company.description}</p>
                )}
                <PriceTag price={company.price} showLabel />
                <div className="mt-auto flex flex-wrap items-center gap-3 text-sm">
                  {company.url && (
                    <a
                      href={companyLink(company.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Visit website <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {company.phone && (
                    <a
                      href={`tel:${company.phone}`}
                      className="inline-flex items-center gap-1 text-gray-600 hover:text-gray-900"
                    >
                      <Phone className="w-4 h-4" /> {company.phone}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed">
            No listings mention drop-off or boxed lunches yet. Browse the{' '}
            <a href="/companies" onClick={go('companies')} className="text-brand-600 underline">
              full directory
            </a>{' '}
            and ask caterers directly about drop-off menus.
          </p>
        )}
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Questions to ask before you order</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
          {QUESTIONS.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
        <p className="text-sm text-gray-700 leading-relaxed mt-6">
          Ordering for an office or a recurring team lunch? Our{' '}
          <a
            href="/corporate-catering"
            onClick={go('corporate-catering')}
            className="text-brand-600 underline"
          >
            corporate catering guide
          </a>{' '}
          covers the same ground for workplace events.
        </p>
      </section>

      <section className="bg-amber-50 rounded-2xl border border-amber-200 p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">A local directory, not a caterer</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Los Angeles Catering Experts is a local directory, not a catering company. We do not
          cook, deliver, take bookings or handle payments, and we cannot confirm a caterer's
          availability for your date. Prices on this page are published prices from caterers'
          own pages, not quotes. Always confirm the menu, minimum order, delivery fee and final
          price directly with the caterer before you order.
        </p>
      </section>
    </div>
  );
};
