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

/**
 * Dishes the vendor actually lists on their own menu or site. Collapsed by
 * default so a card stays scannable, but the list is in the markup either way.
 */
export const DishList: React.FC<{ dishes?: SignatureDish[]; label?: string }> = ({
  dishes,
  label = 'Signature dishes',
}) => {
  if (!dishes || dishes.length === 0) return null;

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
};
