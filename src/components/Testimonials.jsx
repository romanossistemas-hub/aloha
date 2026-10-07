import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ReviewsCarousel from './ReviewsCarousel';
import { getReviews } from '@/lib/googleReviews';
import { siteConfig } from '@/content/site.config';
import { getTherapists } from '@/lib/therapists';

const mentions = (text, aliases) =>
  aliases.some((alias) => new RegExp(`(^|[^\\p{L}])${alias}([^\\p{L}]|$)`, 'iu').test(text));

/** Com `therapistId`, mostra so os depoimentos que citam o terapeuta. */
export default async function Testimonials({ locale, dict, therapistId }) {
  const t = dict.testimonials;
  const [reviews, therapists] = await Promise.all([getReviews(locale), getTherapists()]);
  const therapist = therapists.find((item) => item.id === therapistId);

  const items = therapist
    ? reviews.items.filter((review) => mentions(review.text, therapist.aliases))
    : reviews.items;

  if (!items.length) return null;

  const title = therapist ? t.aboutTherapist.replace('{name}', therapist.name.split(' ')[0]) : t.title;

  return (
    <section id="depoimentos" className="section bg-areia-100">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t.eyebrow} title={title} />

          {reviews.rating && !therapist ? (
            <Reveal delay={160} className="shrink-0 text-sm text-pedra-700">
              <span className="font-serif text-4xl text-mata-900">
                {reviews.rating.toLocaleString(locale === 'en' ? 'en' : 'pt-BR', {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
              </span>
              <span className="ml-2">{t.ratingOn.replace('{n}', reviews.total ?? '')}</span>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={200} className="mt-14">
          <ReviewsCarousel items={items} rotateMs={siteConfig.reviews.rotateMs} labels={t.carousel} />
        </Reveal>

        {reviews.url ? (
          <Reveal delay={260} className="mt-12">
            <a
              href={reviews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-mata-700 underline decoration-mata-900/20 underline-offset-4 transition-colors hover:text-mata-900"
            >
              {t.seeAll}
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
