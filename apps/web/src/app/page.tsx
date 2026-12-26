import { ApiStatus } from '@/components/api-status';

const LAUNCH_BIKES = [
  { name: 'Classic 350', years: '2021 onwards' },
  { name: 'Hunter 350', years: '2022 onwards' },
  { name: 'Himalayan 450', years: '2023 onwards' },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-5 py-6 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <span className="text-lg font-bold tracking-tight">ModGarage</span>
        <ApiStatus />
      </header>

      <main className="flex flex-1 flex-col justify-center py-14">
        <h1 className="max-w-xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          See the mod on your bike before you buy it.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-dust">
          Pick your exact bike, swap parts in 3D, hear the exhaust and get a quote from a shop near
          you.
        </p>

        <h2 className="mt-12 font-semibold">First Royal Enfields in the garage</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {LAUNCH_BIKES.map((bike) => (
            <li key={bike.name} className="flex items-baseline justify-between gap-4 py-3">
              <span className="text-lg">{bike.name}</span>
              <span className="text-dust">{bike.years}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-dust">The 3D garage is being built.</p>
      </main>
    </div>
  );
}
