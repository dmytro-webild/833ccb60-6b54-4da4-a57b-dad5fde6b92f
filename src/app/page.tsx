"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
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
          name: "Products",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Support",
          id: "faq",
        },
      ]}
      brandName="MODA"
      button={{
        text: "Shop Now",
        href: "#products",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Style, Effortless Comfort."
      description="Discover our collection of premium, ethically-made essentials designed for your daily rhythm. Elevate your wardrobe with Moda."
      buttons={[
        {
          text: "Shop New Arrivals",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-posing-studio_23-2148532568.jpg?_wi=1",
          imageAlt: "Fashion Model",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/crinkled-striped-paper-texture_23-2147786570.jpg",
          imageAlt: "Fabric Texture",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-men-looking-woman-standing-center_23-2148134029.jpg",
          imageAlt: "Urban Style",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/assortment-t-shirts_23-2147669600.jpg",
          imageAlt: "Studio Apparel",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-with-braids-portrait_23-2151428270.jpg",
          imageAlt: "Fashion Textures",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Premium Cotton",
          tags: [
            "Sustainable",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3r3dw1",
          imageAlt: "sustainable cotton material icon",
        },
        {
          id: "f2",
          title: "Global Shipping",
          tags: [
            "DHL Partner",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/isometric-export-import-set-circle-compositions-with-text-captions-cargo-vehicles-logistics-management-destination-points-vector-illustration_98292-8526.jpg",
          imageAlt: "global express shipping icon",
        },
        {
          id: "f3",
          title: "24/7 Support",
          tags: [
            "Always On",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/set-color-flat-icons-depicting-woman-shopping-selection-clothes-shoes-bag-store_1284-9829.jpg",
          imageAlt: "premium customer support icon",
        },
        {
          id: "f4",
          title: "Ethical Production",
          tags: [
            "Fair Trade",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/world-map-clipboard-means-transport_23-2147671584.jpg",
          imageAlt: "Ethical manufacturing badge",
        },
        {
          id: "f5",
          title: "Easy Returns",
          tags: [
            "30 Days",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/logistic-icons-set-flat_1284-3997.jpg",
          imageAlt: "Easy returns shipping icon",
        },
      ]}
      title="Why Choose Moda?"
      description="Quality isn't just a promise; it's our signature."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Moda",
          name: "Classic White Tee",
          price: "$29",
          rating: 5,
          reviewCount: "128",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-arabian-muslim-boy-with-originally-hair-sunglasses-posed-streets-roof-against-white-wall_627829-3138.jpg",
        },
        {
          id: "p2",
          brand: "Moda",
          name: "Deep Black Tee",
          price: "$29",
          rating: 5,
          reviewCount: "94",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-classify-clothes_23-2148857541.jpg",
        },
        {
          id: "p3",
          brand: "Moda",
          name: "Ocean Navy Tee",
          price: "$29",
          rating: 4,
          reviewCount: "82",
          imageSrc: "http://img.b2bpic.net/free-photo/shirt-wooden-background_1203-8008.jpg",
        },
        {
          id: "p4",
          brand: "Moda",
          name: "Earth Olive Tee",
          price: "$32",
          rating: 5,
          reviewCount: "56",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-posing-with-hat_23-2149438495.jpg",
        },
        {
          id: "p5",
          brand: "Moda",
          name: "Urban Grey Tee",
          price: "$29",
          rating: 4,
          reviewCount: "41",
          imageSrc: "http://img.b2bpic.net/free-photo/shirt-mockup-concept-with-plain-clothing_23-2149448755.jpg",
        },
        {
          id: "p6",
          brand: "Moda",
          name: "Soft Beige Tee",
          price: "$32",
          rating: 5,
          reviewCount: "33",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-store-with-abstract-concept-architecture_23-2150862176.jpg",
        },
      ]}
      title="Shop Our Essentials"
      description="Classic cuts in modern palettes. Find your perfect fit."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2024",
          title: "Best purchase",
          quote: "The fabric quality is unmatched. Truly premium feel.",
          tag: "Verified Buyer",
          avatarSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
        },
        {
          id: "t2",
          name: "Michael K.",
          date: "Sep 2024",
          title: "Staple item",
          quote: "My new favorite white t-shirt. Holds shape perfectly.",
          tag: "Verified Buyer",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-man-looking-front-him_23-2148422273.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-shot-serious-beautiful-young-woman-wears-bright-makeup-has-trendy-hairstyle-wears-green-jacket-poses-outdoors-urban-place-looks-directly-camera-people-style-concept_273609-57796.jpg",
        },
        {
          id: "t3",
          name: "Elena R.",
          date: "Aug 2024",
          title: "Fits like a dream",
          quote: "The sizing is spot on and the cut is very flattering.",
          tag: "Verified Buyer",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-portrait-pop-up-illustration_23-2151927571.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-lady-with-perfect-make-up-studio-pretty-model-looking-camera-black_549566-465.jpg",
        },
        {
          id: "t4",
          name: "David L.",
          date: "Jul 2024",
          title: "Fast delivery",
          quote: "Shipping was faster than expected. Great experience.",
          tag: "Verified Buyer",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-wearing-polka-dot-blouse-big-hat_273609-19725.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-smiling-woman-with-curly-hair-red-lips-showing-okay-gesture-looking-sati_1258-146594.jpg",
        },
        {
          id: "t5",
          name: "Jessica M.",
          date: "Jun 2024",
          title: "Stylish & Soft",
          quote: "I love the color variety, looks very modern.",
          tag: "Verified Buyer",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-unknown-man-posing-studio_23-2149417570.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-man-with-long-blonde-hair-red-jacket_23-2149020127.jpg",
        },
      ]}
      title="Loved By Thousands"
      description="Real feedback from our fashion-forward community."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "member",
          title: "Member Tier",
          price: "$0",
          period: "/year",
          features: [
            "10% off items",
            "Free standard shipping",
          ],
          button: {
            text: "Join Free",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-2704.jpg",
          imageAlt: "premium casual wear lifestyle shoot",
        },
        {
          id: "gold",
          title: "Gold Tier",
          price: "$49",
          period: "/year",
          features: [
            "25% off items",
            "Express global shipping",
            "Exclusive sales",
          ],
          button: {
            text: "Upgrade Now",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-posing-studio_23-2148532568.jpg?_wi=2",
          imageAlt: "premium casual wear lifestyle shoot",
        },
      ]}
      title="Member Exclusives"
      description="Unlock VIP benefits with our Moda rewards."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "DHL Express",
        "Stripe Secure",
        "Cotton Global",
        "Moda Studio",
        "Design Collective",
        "Elite Fashion",
        "Green Apparels",
      ]}
      title="Trusted Partners"
      description="Reliable logistics and payment security."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you ship to India?",
          content: "Yes, we ship globally using DHL Express with real-time tracking.",
        },
        {
          id: "q2",
          title: "What payment methods do you accept?",
          content: "We support Stripe, PayPal, and major credit cards.",
        },
        {
          id: "q3",
          title: "How can I track my order?",
          content: "Once your order ships, you will receive a tracking link via email.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-smartphone-notebook-with-pencil-glass-water-pots-with-flowers-workplace_613910-4447.jpg"
      title="Need Help?"
      description="Answers to common questions about our products and shipping."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join the Moda Community"
      description="Sign up for 15% off your first order and exclusive promotions."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="MODA"
      copyrightText="© 2025 Moda. All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
