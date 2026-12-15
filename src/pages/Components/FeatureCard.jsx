




function FeatureCard({ f }) {
  return (
     <div key={f.title} className="bg-ink p-7">
                <f.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/65">{f.text}</p>
              </div>
  );
}

export default FeatureCard