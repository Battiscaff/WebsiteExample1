import { Hero } from '../components/sections/Hero';
import { Benefits } from '../components/sections/Benefits';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { About } from '../components/sections/About';
import { Ingredients } from '../components/sections/Ingredients';
import { CollectionBanner } from '../components/sections/CollectionBanner';
import { Reviews } from '../components/sections/Reviews';
import { Newsletter } from '../components/sections/Newsletter';

export function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <About />
      <Ingredients />
      <CollectionBanner />
      <Reviews />
      <Newsletter />
    </>
  );
}
