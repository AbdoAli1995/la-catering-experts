import React from 'react';
import type { PublishedPrice, SignatureDish } from '../types';

/**
 * The vendor's own published figure, formatted for display.
 * Only vendors that publish a price carry one, so an empty field means
 * "not published", never "we guessed".
 */
export const formatPrice = (price: PublishedPrice): string => {
  const amount = Number.isInteger(price.amount) ? String(price.amount) : price.amount.toFixed(2);
  return `${price.qualifier ? `${price.qualifier} ` : ''}$${amount} ${price.unit}`;
};

export const PriceTag: React.FC<{ price?: PublishedPrice; className?: string }> = ({ price, className = '' }) => {
  if (!price) return null;

  return (
    <div className={`mb-2.5 ${className}`}>
      <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-950">
        {formatPrice(price)}
      </span>
      {price.note && <span className="ml-1.5 text-[11px] text-gray-500">{price.note}</span>}
    </div>
  );
};

interface DishListProps {
  dishes?: SignatureDish[];
  label?: string;
  /**
   * How many dish names to print on the card itself, with the rest behind the
   * expander. Omit for the fully collapsed list other pages use.
   */
  preview?: number;
}

/**
 * Dishes the vendor actually lists on their own menu or site.
 *
 * On the directory card (`preview`) the first names are printed where a visitor
 * sees them without tapping, because a dish list nobody opens is a dish list
 * nobody reads. The rest stay behind the expander as "+N more". Elsewhere the
 * list stays collapsed so those pages keep their shape.
 */
export const DishList: React.FC<DishListProps> = ({ dishes, label = 'Signature dishes', preview }) => {
  if (!dishes || dishes.length === 0) return null;

  if (preview === undefined) {
    return (
      <details className="mb-3">
        <summary className="cursor-pointer text-xs font-semibold text-amber-800 hover:underline">
          {label} ({dishes.length})
        </summary>
        <ul className="mt-2 space-y-1">
          {dishes.map((dish) => (
            <li key={dish.name} className="text-xs leading-snug text-gray-700">
              <span className="font-medium text-gray-900">{dish.name}</span>
              {dish.note && <span className="text-gray-500"> &middot; {dish.note}</span>}
            </li>
          ))}
        </ul>
      </details>
    );
  }

  const shown = dishes.slice(0, Math.max(preview, 0));
  const rest = dishes.slice(shown.length);

  return (
    <div className="mb-3">
      <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">{label}</p>
      <p className="text-xs leading-snug text-gray-700">
        {shown.map((dish, index) => (
          <React.Fragment key={dish.name}>
            <span className="font-medium text-gray-900">{dish.name}</span>
            {index < shown.length - 1 && <span className="text-gray-400"> &middot; </span>}
          </React.Fragment>
        ))}
      </p>
      {rest.length > 0 && (
        <details className="mt-1">
          <summary className="cursor-pointer text-xs font-semibold text-amber-800 hover:underline">
            +{rest.length} more
          </summary>
          <ul className="mt-2 space-y-1">
            {rest.map((dish) => (
              <li key={dish.name} className="text-xs leading-snug text-gray-700">
                <span className="font-medium text-gray-900">{dish.name}</span>
                {dish.note && <span className="text-gray-500"> &middot; {dish.note}</span>}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
};
