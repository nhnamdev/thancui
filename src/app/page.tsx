'use client';

import { useState } from 'react';
import TopHeader from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/TopHeader';
import NavigationHeader from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/NavigationHeader';
import HeroSlider from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/HeroSlider';
import AboutSection from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/AboutSection';
import ProductsSection from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/ProductsSection';
import QualitySection from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/QualitySection';
import BlogGrid from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/BlogGrid';
import SocialSection from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/SocialSection';
import Footer from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/Footer';
import FormModals from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/FormModals';
import FloatingContact from '@/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/FloatingContact';

export default function Home() {
  const [activeModal, setActiveModal] = useState<'catalogue' | 'requirement' | 'sample' | null>(null);

  const openCatalogue = () => setActiveModal('catalogue');
  const closeModal = () => setActiveModal(null);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Header Sections */}
      <TopHeader />
      <NavigationHeader />

      {/* 2. Main content */}
      <main className="flex-grow">
        {/* Hero Slider */}
        <HeroSlider />

        {/* About Info Section */}
        <AboutSection onGetCatalogueClick={openCatalogue} />

        {/* Products Grid Section */}
        <ProductsSection />

        {/* Quality Bullet Grid with video overlay */}
        <QualitySection />

        {/* Blog Post List */}
        <BlogGrid onGetCatalogueClick={openCatalogue} />

        {/* Social media connections */}
        <SocialSection />
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Interactive floating widget details */}
      <FloatingContact />

      {/* 5. Modals Overlay */}
      <FormModals activeModal={activeModal} onClose={closeModal} />
    </div>
  );
}
