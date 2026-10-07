import Image from 'next/image';
import { initials } from '@/content/therapists';

export default function TherapistPortrait({ therapist, workAlt, withWorkPhoto = true, priority = false }) {
  const showWork = withWorkPhoto && therapist.photo && therapist.workPhoto;

  if (!therapist.photo) {
    return (
      <div
        aria-hidden="true"
        className="grain relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-mata-700 via-mata-800 to-mata-950"
      >
        <span className="font-serif text-7xl font-light tracking-wide text-areia-100/80">
          {initials(therapist.name)}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative ${showWork ? 'pb-14 pr-10 sm:pb-16 sm:pr-14' : ''}`}>
      <Image
        src={therapist.photo}
        alt={therapist.name}
        width={800}
        height={1000}
        priority={priority}
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="aspect-[4/5] w-full rounded-2xl object-cover"
      />
      {showWork ? (
        <Image
          src={therapist.workPhoto}
          alt={(workAlt || '').replace('{name}', therapist.name.split(' ')[0])}
          width={800}
          height={1000}
          sizes="(min-width: 1024px) 18vw, 45vw"
          className="absolute bottom-0 right-0 aspect-[4/5] w-[46%] rounded-2xl border-[6px] border-areia-50 object-cover shadow-xl shadow-mata-900/15"
        />
      ) : null}
    </div>
  );
}
