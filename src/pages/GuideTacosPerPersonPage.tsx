import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GUIDE_TACOS, GUIDE_TACOS_FAQ, GUIDE_TACOS_SOURCES } from '../data/guideTacosPerPerson';

interface GuideTacosPerPersonPageProps {
  onNavigate: (view: string) => void;
}

const GUEST_COUNTS = [10, 25, 50, 100] as const;

/**
 * Editorial guide. The first paragraph under the heading is the direct answer,
 * written so an answer engine can lift it whole: the number, the exceptions,
 * and the unit it is measured in, before any context.
 */
export const GuideTacosPerPersonPage: React.FC<GuideTacosPerPersonPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('calculator');
        }}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Calculator &amp; Directory
      </a>

      <article className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-xs space-y-8">
        <header className="border-b border-gray-100 pb-6 space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Catering guide</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            How Many Tacos Per Person? A Los Angeles Taco Catering Guide
          </h1>
          <p className="text-xs text-gray-500">
            By {GUIDE_TACOS.author} · Published December 19, 2026 · Last updated December 22, 2026
          </p>
        </header>

        <section className="bg-amber-50/60 border-l-4 border-amber-600 p-6 rounded-r-xl space-y-3">
          <h2 className="text-lg font-bold text-gray-900">The short answer</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Plan for <strong>three tacos per adult</strong> at a dinner, <strong>two</strong> if the meal comes with
            heavy sides, and <strong>four or more</strong> for teenagers, sports teams and crew meals. Children under
            ten count as half an adult.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            That works out to about <strong>4 to 6 ounces of cooked meat per person</strong>, and it is the range Los
            Angeles taco cart operators plan with when they quote a per-person price.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Tacos per person, by event</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left text-gray-700">
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Event
                  </th>
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Tacos per adult
                  </th>
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Why
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr>
                  <td className="p-3 border border-gray-200">Seated dinner, tacos as the main</td>
                  <td className="p-3 border border-gray-200 font-semibold">3</td>
                  <td className="p-3 border border-gray-200">The default. Add sides and most people stop at three.</td>
                </tr>
                <tr className="bg-gray-50/60">
                  <td className="p-3 border border-gray-200">Lunch or office event with rice, beans and a second main</td>
                  <td className="p-3 border border-gray-200 font-semibold">2</td>
                  <td className="p-3 border border-gray-200">People eat less at midday, and the sides do the filling.</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Standing reception with drinks and passed food</td>
                  <td className="p-3 border border-gray-200 font-semibold">3 to 4</td>
                  <td className="p-3 border border-gray-200">People graze for longer and eat later than they planned.</td>
                </tr>
                <tr className="bg-gray-50/60">
                  <td className="p-3 border border-gray-200">Crew meal, sports team, teenagers</td>
                  <td className="p-3 border border-gray-200 font-semibold">4 or more</td>
                  <td className="p-3 border border-gray-200">Higher appetites, and no sides to slow them down.</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Children under 10</td>
                  <td className="p-3 border border-gray-200 font-semibold">Half an adult</td>
                  <td className="p-3 border border-gray-200">Count them as half a guest when you total the order.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">
            How many tacos for 10, 25, 50 or 100 guests?
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            These totals are simple multiplication from the per-person rules above, before any buffer. Count guests as{' '}
            <strong>adult equivalents</strong>: one adult is one, and a child under ten is one-half. An office lunch
            with heavy sides or a second main uses <strong>2 tacos per adult equivalent</strong>; a party or dinner
            where tacos are the main uses <strong>3</strong>; and a wedding or evening reception uses{' '}
            <strong>3 to 4</strong>, with the top of the range for a long, standing event or tacos as the only main
            food.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <caption className="text-left text-xs text-gray-500 pb-2">
                Base taco totals by adult-equivalent guest count and event type, before a buffer.
              </caption>
              <thead>
                <tr className="bg-gray-50 text-left text-gray-700">
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Adult-equivalent guests
                  </th>
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Office lunch, heavy sides (2 each)
                  </th>
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Party or dinner, tacos as the main (3 each)
                  </th>
                  <th scope="col" className="p-3 border border-gray-200 font-bold">
                    Wedding or evening reception (3 to 4 each)
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {GUEST_COUNTS.map((guests, index) => (
                  <tr key={guests} className={index % 2 === 1 ? 'bg-gray-50/60' : undefined}>
                    <th scope="row" className="p-3 border border-gray-200 text-left font-bold">
                      {guests} guests
                    </th>
                    <td className="p-3 border border-gray-200 font-semibold">{guests * 2} tacos</td>
                    <td className="p-3 border border-gray-200 font-semibold">{guests * 3} tacos</td>
                    <td className="p-3 border border-gray-200 font-semibold">
                      {guests * 3} to {guests * 4} tacos
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-bold text-gray-900">Then add the buffer</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Use this planning formula:{' '}
              <strong>adult equivalents × tacos per person × 1.10 to 1.15, rounded up</strong>. The 10 to 15 percent
              buffer is the allowance cited from DoorDash below; it is not built into the table. For example, a
              50-guest dinner starts at 150 tacos and becomes <strong>165 to 173 tacos</strong> with the buffer.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>
                <strong>Heavy sides:</strong> rice, beans, salad and a second main are what justify the 2-per-person
                office-lunch column. Chips and salsa alone do not automatically turn a dinner into a 2-per-person
                event.
              </li>
              <li>
                <strong>Bigger appetites:</strong> for teenagers, sports teams and crew meals, start at 4 per person.
                For those groups, the top of the wedding/evening range is a floor, not a cap.
              </li>
              <li>
                <strong>Children:</strong> convert the guest list before using the table. For example, 40 adults plus
                20 children under ten equals 50 adult equivalents, so a dinner starts at 150 tacos before the buffer.
              </li>
              <li>
                <strong>Tortillas:</strong> plan at least one tortilla for every taco in the final buffered count,
                plus a handful extra for tears and dropped tortillas.
              </li>
            </ul>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            Once you have a count, compare the independent carts, trucks and taco bars in our{' '}
            <a
              href="/taco-catering"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('taco-catering');
              }}
              className="text-amber-700 underline hover:text-amber-800"
            >
              Los Angeles taco catering directory
            </a>
            , or put the same guest count into the{' '}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('calculator');
              }}
              className="text-amber-700 underline hover:text-amber-800"
            >
              catering cost calculator
            </a>{' '}
            to estimate the budget. We are a directory and planning guide, not the caterer, so confirm the final count
            and minimum with the company you choose.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Where these numbers come from</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Two published sources, both from operators who cater taco bars for a living:
          </p>
          <ul className="space-y-3 text-sm text-gray-700 leading-relaxed">
            <li className="border-l-2 border-gray-200 pl-4">
              <strong>DoorDash's guide for business taco bars</strong> says to plan on roughly three tacos per person,
              budget 4 to 6 ounces of cooked meat per person to support that, and order about 10 to 15 percent above
              your confirmed headcount rather than doubling it.{' '}
              <a
                href="https://business.doordash.com/en-us/blog/taco-bar-ideas"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-700 underline hover:text-amber-800"
              >
                Read the source
              </a>
            </li>
            <li className="border-l-2 border-gray-200 pl-4">
              <strong>Chapala Cafe &amp; Grill</strong>, a Fontana caterer that runs taco bars across the Inland
              Empire, plans three tacos per adult at dinner, two when there are heavy sides, and four or more for
              construction crews, athletes and teenagers, with children under ten counted as half an adult.{' '}
              <a
                href="https://chapalacafeandgrill.com/how-much-food-per-person-catering"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-700 underline hover:text-amber-800"
              >
                Read the source
              </a>
            </li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed">
            They agree on the middle of the range, which is why three per adult is the number to start from. The rest of
            this guide is about when to move off it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Why the event type changes the number</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Three tacos is a dinner number. Four things move it:
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Time of day.</strong> A 12:30 office lunch and a 7 pm wedding do not eat the same amount. Midday
            events with rice, beans and a salad run closer to two tacos per person.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>What else is on the table.</strong> Chips, guacamole, elote, a second protein and a dessert table
            all reduce taco count. A cart with nothing but tortillas, meat and salsa increases it.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Standing versus seated.</strong> At a standing reception people eat over two or three hours instead
            of one sitting, and they come back for a second pass. Budget the top of the range.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Who is in the room.</strong> A crew that has been on its feet since 6 am, a high school team, or a
            table of teenagers will clear four tacos each without effort.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">The meat math</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            If you are buying or briefing by weight rather than by taco count:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>
              <strong>4 to 6 ounces of cooked meat per person</strong> covers three tacos.
            </li>
            <li>
              Cooked weight, not raw. Meat loses roughly a quarter of its weight while cooking, so 5 ounces cooked is
              closer to 6.5 to 7 ounces raw.
            </li>
            <li>
              If you are serving two proteins, split the total between them, and put a little extra on whichever one
              your guests will finish first. Chicken and al pastor usually go before beef.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Sides, tortillas and the tray math</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Sides are where a taco bar either feels generous or runs out halfway down the line. A working ratio from a
            caterer who does this weekly:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>One <strong>rice</strong> tray and one <strong>bean</strong> tray per 25 guests.</li>
            <li>One <strong>appetizer</strong> tray per 20 guests if people are grazing before the meal.</li>
            <li>Tray sizes to plan around: a small tray feeds 10 to 15, a medium 20 to 25, a large 40 to 50.</li>
            <li>
              Tortillas: three tacos per person means three tortillas per person, plus a handful extra. Corn and flour
              both, if the budget allows, so gluten-free guests are covered without a separate order.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Kids, vegetarians and the guests who will not eat tacos</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>Children under ten: count each as half an adult.</li>
            <li>
              Vegetarians: at least one filling that is a real dish, not a plate of grilled vegetables. Nopales, rajas,
              mushrooms or a proper bean filling. In Los Angeles most taco carts now offer one, and it is worth
              confirming it is cooked on a separate surface.
            </li>
            <li>
              There is usually one guest in twenty who does not want a taco at all. A quesadilla station or a rice bowl
              base costs little and covers them.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">What this costs in Los Angeles</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            On the published prices behind our directory, a taco bar in Los Angeles runs{' '}
            <strong>$11 to $25 per person</strong> before tax, service charge and gratuity, and the individual taco
            carts and trucks we list currently start between <strong>$18 and $25 per person</strong>. The full per-guest
            breakdown by service style is on our{' '}
            <a
              href="/catering-costs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catering-costs');
              }}
              className="text-amber-700 underline hover:text-amber-800"
            >
              catering costs page
            </a>
            .
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            A rough way to use that: at $20 per person, a 100-guest taco dinner is about $2,000 of food before fees. The
            same 100 guests at two tacos each on a lunch menu is not half the price, because minimums and staffing do
            not scale down with appetite. Ask what the minimum is before you plan around a smaller count.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">A worked example: 100 guests, dinner</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>
              <strong>Tacos:</strong> 100 adults × 3 = 300 tacos, plus a 10 percent buffer = 330.
            </li>
            <li>
              <strong>Meat:</strong> 100 × 4 to 6 ounces cooked = 400 to 600 ounces, which is{' '}
              <strong>25 to 37.5 pounds cooked</strong>, roughly 33 to 50 pounds raw.
            </li>
            <li>
              <strong>Tortillas:</strong> 330, split between corn and flour.
            </li>
            <li>
              <strong>Rice and beans:</strong> four trays of each (one per 25 guests).
            </li>
            <li>
              <strong>Appetizers:</strong> five trays if people arrive hungry.
            </li>
            <li>
              <strong>Non-taco eaters:</strong> a quesadilla or bowl option for about five guests.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">How to order it from a taco cart in Los Angeles</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
            <li>
              Ask for the <strong>guest minimum</strong> and the <strong>service window</strong>. Two to three hours of
              service is typical; a longer window usually means a second shift of staff.
            </li>
            <li>
              Confirm whether the quote includes <strong>on-site taqueros, the grill and its fuel, setup, travel,
              cleanup, tax and gratuity</strong>. A per-person price that looks low often excludes two or three of
              those.
            </li>
            <li>
              For a truck, confirm the <strong>parking footprint</strong> and whether your venue or street needs a
              permit.
            </li>
            <li>
              Confirm the <strong>vegetarian option</strong> and whether it is cooked separately.
            </li>
            <li>
              Give a <strong>guarantee number</strong> a week out. Caterers cook to the guarantee, and the buffer is
              cheaper than running out.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Questions people ask</h2>
          {GUIDE_TACOS_FAQ.map((entry) => (
            <div key={entry.question} className="space-y-1">
              <h3 className="text-base font-bold text-gray-900">{entry.question}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3 border-t border-gray-100 pt-6">
          <h2 className="text-xl font-bold text-gray-900">Sources</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            {GUIDE_TACOS_SOURCES.map((source) => (
              <li key={source.url}>
                {source.label}, accessed December 19, 2026:{' '}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 underline hover:text-amber-800 break-words"
                >
                  {source.url}
                </a>
              </li>
            ))}
            <li>
              Los Angeles Catering Experts,{' '}
              <a
                href="/catering-costs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catering-costs');
                }}
                className="text-amber-700 underline"
              >
                Catering Costs in Los Angeles, by Service Style and Headcount
              </a>
            </li>
            <li>
              Los Angeles Catering Experts,{' '}
              <a
                href="/taco-catering"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('taco-catering');
                }}
                className="text-amber-700 underline"
              >
                Taco Catering in Los Angeles
              </a>
            </li>
          </ul>
        </section>

        <section className="bg-gray-50 rounded-xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-gray-900">Work out your own numbers</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Use the calculator for a budget estimate, then compare independent Los Angeles taco caterers in the
            directory. Each listed company sets its own menu, minimum and final quote.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('calculator');
              }}
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold px-5 py-3 rounded-xl"
            >
              Open the catering calculator <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/taco-catering"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('taco-catering');
              }}
              className="inline-flex items-center gap-2 bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 text-sm font-bold px-5 py-3 rounded-xl"
            >
              Browse taco caterers <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
};
