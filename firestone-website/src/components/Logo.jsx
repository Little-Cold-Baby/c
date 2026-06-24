export default function Logo({ small = false }) {
  const h = small ? 'h-20' : 'h-24 md:h-32';

  return (
    <img
      src="/logo.png"
      alt="火石影视"
      className={`${h} w-auto object-contain`}
    />
  );
}
