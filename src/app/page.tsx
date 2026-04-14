"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Calendar, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Gallery",
          id: "features",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Diodro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Botanical Artistry for Your Home"
      description="Diodro Flowers Studio creates bespoke arrangements inspired by the natural beauty of the season. Discover the perfect floral touch for your special moments."
      kpis={[
        {
          value: "500+",
          label: "Bespoke Arrangements",
        },
        {
          value: "15+",
          label: "Years of Experience",
        },
        {
          value: "100%",
          label: "Fresh Daily Blooms",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
        {
          text: "Visit Studio",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-floral-composition_23-2150969023.jpg"
      imageAlt="fresh flowers bouquet shop interior"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910647.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/composed-vases-with-flowers_23-2147761215.jpg",
          alt: "Composed vases with flowers",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910655.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vintage-flower-background_1339-122.jpg",
          alt: "vintage flower background",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-male-florist-wrapping-flower-bouquet-flower-shop_23-2148075337.jpg",
          alt: "Portrait of a male florist wrapping the flower bouquet in the flower shop",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
      marqueeItems={[
        {
          type: "text",
          text: "Artisan Crafted",
        },
        {
          type: "text",
          text: "Sustainably Sourced",
        },
        {
          type: "text",
          text: "Seasonal Blooms",
        },
        {
          type: "text",
          text: "Wedding Experts",
        },
        {
          type: "text",
          text: "Daily Delivery",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Rooted in Passion"
      description={[
        "At Diodro, we believe every flower tells a unique story. Our studio blends traditional florist techniques with contemporary artistic design to provide exceptional floral experiences.",
        "From intimate birthday bouquets to grand wedding landscapes, we source only the finest blooms, ensuring every arrangement radiates beauty and longevity.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Star,
          title: "Wedding Design",
          description: "Full-service floral styling for your dream wedding day.",
        },
        {
          icon: Calendar,
          title: "Subscription Service",
          description: "Weekly or monthly fresh blooms delivered to your door.",
        },
        {
          icon: Users,
          title: "Design Workshops",
          description: "Hands-on classes to learn the art of composition.",
        },
      ]}
      title="Our Floral Services"
      description="Comprehensive floral design services for individuals, events, and businesses."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Diodro",
          name: "Spring Peony Joy",
          price: "$65",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-arm-posing-with-flower_23-2149640623.jpg",
          imageAlt: "minimalist bouquet of pink peonies",
        },
        {
          id: "p2",
          brand: "Diodro",
          name: "Wildflower Meadow",
          price: "$45",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/back-view-woman-holding-beautiful-flowers_23-2149435999.jpg",
          imageAlt: "rustic wildflower meadow bouquet",
        },
        {
          id: "p3",
          brand: "Diodro",
          name: "Classic Elegance",
          price: "$85",
          rating: 4,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/blossoms-colorful-backdrops_23-2151916657.jpg",
          imageAlt: "elegant white lily funeral spray",
        },
        {
          id: "p4",
          brand: "Diodro",
          name: "Sunny Sunflower",
          price: "$50",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-posing-with-sunflowers_23-2149736221.jpg",
          imageAlt: "vibrant sunflower sunshine arrangement",
        },
        {
          id: "p5",
          brand: "Diodro",
          name: "Orchid Sophistication",
          price: "$120",
          rating: 5,
          reviewCount: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/decorated-vase-flowers-window_181624-18674.jpg",
          imageAlt: "modern orchid glass vase arrangement",
        },
        {
          id: "p6",
          brand: "Diodro",
          name: "Everlasting Dried Bunch",
          price: "$75",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-home-composition-with-candles-protea-bouquet_169016-19136.jpg",
          imageAlt: "dried flower bouquet artistic arrangement",
        },
      ]}
      title="Curated Collections"
      description="Hand-picked bouquets for every occasion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Amazing wedding flowers!",
          quote: "The team at Diodro transformed our wedding into a floral dreamscape. Simply stunning.",
          name: "Sarah Miller",
          role: "Bride",
          imageSrc: "http://img.b2bpic.net/free-photo/blossom-engagement-romantic-decoration-party_1304-1072.jpg",
          imageAlt: "happy bride holding flower bouquet",
        },
        {
          id: "t2",
          title: "Perfect birthday surprise",
          quote: "I ordered a custom bouquet for my wife's birthday, and she hasn't stopped raving about it.",
          name: "James Anderson",
          role: "Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-with-mother-s-day-gift-bouquet-chrysanthemum-flowers-her-hands_169016-15440.jpg",
          imageAlt: "smiling man holding bouquet flowers",
        },
        {
          id: "t3",
          title: "Excellent corporate design",
          quote: "Their arrangements add such a sophisticated touch to our office lobby every single week.",
          name: "Chloe Vance",
          role: "Office Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-small-vases-with-beautiful-purple-hortensia-flower_181624-33208.jpg",
          imageAlt: "corporate event floral table centerpiece",
        },
        {
          id: "t4",
          title: "Incredibly fresh blooms",
          quote: "I've tried many studios, but Diodro's flowers always last twice as long.",
          name: "Emma Roberts",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/romantic-valentines-day-concept-dreamy-woman-with-bouquet-pink-rose-looking-aside-logo-holding_1258-152667.jpg",
          imageAlt: "woman choosing flowers at studio",
        },
        {
          id: "t5",
          title: "Highly recommended",
          quote: "Beautiful, artistic, and always professional. My go-to studio in the city.",
          name: "Mark Evans",
          role: "Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-elderly-female-gardener-wearing-gardening-hat-holding-vegetable-basket-shoulder_141793-104032.jpg",
          imageAlt: "man giving flowers romantic surprise",
        },
      ]}
      title="Loved by Our Clients"
      description="Stories of beauty from our wonderful community."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={true}
      names={[
        "Wedding Planner Co.",
        "Grand Hotel",
        "Gourmet Dining",
        "Artisan Gallery",
        "Eco Living",
        "Fashion Chic",
        "Life Magazine",
      ]}
      title="Trusted Partner"
      description="Collaborating with leading brands to bring natural elegance to events."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you deliver?",
          content: "Yes, we offer local delivery across the entire metropolitan area.",
        },
        {
          id: "f2",
          title: "How to care for flowers?",
          content: "Keep away from direct heat, change water daily, and trim stems at a 45-degree angle.",
        },
        {
          id: "f3",
          title: "Can I request custom colors?",
          content: "Absolutely! Reach out to our design team to discuss your specific floral palette.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/florist-making-beautiful-floral-bouquet_23-2148846492.jpg"
      title="Common Questions"
      description="Learn more about our services and care."
      faqsAnimation="slide-up"
      imageAlt="florist working with flowers workshop"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get in Touch"
      description="Ready to bring flowers into your life? Contact our studio today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your event or request",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-redhead-female-florist-wearing-uniform-working-flower-shop_613910-4520.jpg"
      imageAlt="florist talking on phone at counter"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Shop",
              href: "#products",
            },
            {
              label: "Gallery",
              href: "#features",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Diodro"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
