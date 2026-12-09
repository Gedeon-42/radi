
import SectionHeading from '../../layouts/SectionHeading';
import FeatureCard from './FeatureCard';
import { FEATURES } from '../../data/data';

function Features() {
  return (
    <section id="features" className="relative py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to run your business"
          sub="Six powerful modules that work together — no more juggling five different tools."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features