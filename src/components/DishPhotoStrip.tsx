import { CompanyPhotoFigure } from './CompanyPhoto';
import { photoFor } from '../data/companyPhotos';
import { ALL_COMPANIES } from '../data/caterers';

interface DishPhotoStripProps {
  heading: string;
  companyIds: string[];
}

/** A strip of dish photos for companies that have one, shown on cost pages. */
export const DishPhotoStrip = ({ heading, companyIds }: DishPhotoStripProps) => {
  const items = companyIds
    .map((id) => ({
      id,
      photo: photoFor(id),
      name: ALL_COMPANIES.find((company) => company.id === id)?.name ?? id,
    }))
    .filter((item) => item.photo);
  if (items.length === 0) return null;
  return (
    <section aria-label={heading} className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900">{heading}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <CompanyPhotoFigure key={item.id} photo={item.photo} companyName={item.name} />
        ))}
      </div>
    </section>
  );
};
