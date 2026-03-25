interface PageHeroProps {
  title: string;
  subtitle: string;
}

const PageHero = ({ title, subtitle }: PageHeroProps) => (
  <section className="bg-cream-dark px-11 py-20">
    <h1 className="font-serif text-[52px] font-light text-foreground mb-4 leading-[1.1]">
      {title}
    </h1>
    <p className="text-sm font-light text-muted-foreground max-w-[520px] leading-[1.9]">
      {subtitle}
    </p>
  </section>
);

export default PageHero;