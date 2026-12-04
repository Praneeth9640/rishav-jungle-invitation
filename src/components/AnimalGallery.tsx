import TiltedCard from '@/components/reactbits/TiltedCard'
import { ANIMAL_PHOTOS, ANIMAL_VIDEOS } from '@/data/event'

export function AnimalGallery() {
  return (
    <section className="relative px-5 py-20 sm:py-28" aria-labelledby="wildlife-title">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs uppercase tracking-[0.28em] text-[#95d5b2]">Meet the crew</p>
        <h2
          id="wildlife-title"
          className="mt-3 text-center font-[family-name:var(--font-display)] text-3xl text-[#f4fff8] sm:text-5xl"
        >
          Jungle wildlife
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[#d8f3dc]/85">
          Real photos and looping clips — tilt the cards and explore the party friends.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {ANIMAL_PHOTOS.map((animal, i) => (
            <div key={animal.id} className="flex justify-center">
              <TiltedCard
                imageSrc={animal.src}
                altText={animal.label}
                captionText={animal.caption}
                containerHeight="260px"
                containerWidth="100%"
                imageHeight="240px"
                imageWidth="100%"
                rotateAmplitude={14}
                scaleOnHover={1.06}
                showTooltip
                floating
                intro
                introDelay={i * 70}
                glare={0.45}
                shadow={0.55}
                radius={18}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {ANIMAL_VIDEOS.map((clip) => (
            <figure
              key={clip.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d3328]/50 shadow-xl"
            >
              <video
                className="aspect-video w-full object-cover"
                src={clip.src}
                poster={clip.poster}
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption className="px-4 py-3 text-sm text-[#d8f3dc]">
                Live {clip.label.toLowerCase()} clip
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
