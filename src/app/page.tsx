"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Briefcase, Building2, Code, Headphones, LayoutDashboard, LineChart, Palette, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",          id: "#home"},
        {
          name: "About",          id: "#about"},
        {
          name: "Services",          id: "#services"},
        {
          name: "Solutions",          id: "#solutions"},
        {
          name: "Team",          id: "#team"},
        {
          name: "Testimonials",          id: "#testimonials"},
        {
          name: "FAQ",          id: "#faq"},
        {
          name: "Contact",          id: "#contact"},
      ]}
      brandName="ACSAI"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardCarousel
      background={{
        variant: "plain"}}
      title="Transforming Ideas into Intelligent Digital Solutions"
      description="ACSAI delivers innovative digital marketing, web development, AI automation, branding, and business solutions to help your business thrive in the digital era."
      buttons={[
        {
          text: "Get Started",          href: "#contact"},
        {
          text: "Learn More",          href: "#about"},
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/ai-site-helping-with-software-production_1268-21621.jpg",          imageAlt: "Futuristic digital marketing dashboard"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hacking-script-running-hideout-pcs_482257-87163.jpg",          imageAlt: "Modern web development workspace"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-robot-hummingbird_23-2151443848.jpg",          imageAlt: "AI automation robot interacting with holographic interface"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/circuit-board-chip-technology-concept_53876-132228.jpg",          imageAlt: "Branding expert sketching concepts on digital tablet"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg",          imageAlt: "Professionals collaborating around a business solution display"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-squares-pattern-background_1123-379.jpg",          imageAlt: "ACSAI logo with glowing circuit board pattern"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="About ACSAI: Innovating for Digital Success"
      description="At ACSAI, we are passionate about empowering businesses with cutting-edge digital capabilities. With a team of seasoned experts, we blend creativity with technology to craft solutions that drive engagement, streamline operations, and accelerate growth. Our commitment to excellence and client-centric approach ensures that we deliver measurable results, transforming your challenges into opportunities in the fast-evolving digital landscape."
      imageSrc="http://img.b2bpic.net/free-photo/multiethnic-tech-venture-company-securing-funding-pioneering-software_482257-125200.jpg"
      imageAlt="Diverse team collaborating on a digital marketing strategy"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: LineChart,
          title: "Digital Marketing",          description: "Unlock your online potential with our data-driven strategies for SEO, SEM, social media, and content marketing."},
        {
          icon: Code,
          title: "Web Development",          description: "Craft stunning, responsive, and high-performance websites and applications tailored to your vision."},
        {
          icon: LayoutDashboard,
          title: "AI Automation",          description: "Integrate intelligent automation solutions to streamline operations, enhance efficiency, and drive innovation."},
        {
          icon: Palette,
          title: "Branding & Design",          description: "Build a powerful and memorable brand identity with our creative design and strategic branding services."},
        {
          icon: Briefcase,
          title: "Business Solutions",          description: "Optimize your business processes and achieve strategic goals with our expert consulting and custom solutions."},
      ]}
      title="Our Core Services"
      description="Leveraging expertise across diverse digital domains, we provide comprehensive services tailored to your business needs."
    />
  </div>

  <div id="solutions" data-section="solutions">
      <ProductCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "prod-1",          brand: "ACSAI Solutions",          name: "E-commerce Accelerator",          price: "Custom Quote",          rating: 5,
          reviewCount: "120",          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-with-computer_23-2149930993.jpg",          imageAlt: "E-commerce website design on a laptop"},
        {
          id: "prod-2",          brand: "ACSAI AI",          name: "Intelligent Analytics Dashboard",          price: "Custom Quote",          rating: 5,
          reviewCount: "95",          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg",          imageAlt: "AI-powered analytics dashboard app on a phone"},
        {
          id: "prod-3",          brand: "ACSAI Marketing",          name: "Full-Stack Digital Campaigns",          price: "Custom Quote",          rating: 5,
          reviewCount: "150",          imageSrc: "http://img.b2bpic.net/free-photo/tablet-with-applications_1134-123.jpg",          imageAlt: "Visual representation of a digital marketing campaign"},
        {
          id: "prod-4",          brand: "ACSAI Branding",          name: "Premium Brand Identity Package",          price: "Custom Quote",          rating: 5,
          reviewCount: "70",          imageSrc: "http://img.b2bpic.net/free-photo/two-male-graphic-designers-holding-color-swatch_1170-765.jpg",          imageAlt: "Modern logo design on a metallic surface"},
        {
          id: "prod-5",          brand: "ACSAI Automation",          name: "Smart Workflow Optimization",          price: "Custom Quote",          rating: 5,
          reviewCount: "80",          imageSrc: "http://img.b2bpic.net/free-photo/automation-production-system-operation-precess-concept_53876-138637.jpg",          imageAlt: "Automated business processes with AI intervention"},
        {
          id: "prod-6",          brand: "ACSAI Web",          name: "Scalable Cloud Infrastructure",          price: "Custom Quote",          rating: 5,
          reviewCount: "110",          imageSrc: "http://img.b2bpic.net/free-photo/security-cloud_1048-2442.jpg",          imageAlt: "Server rack with glowing blue lights"},
      ]}
      title="Innovative Solutions for Modern Businesses"
      description="Explore our portfolio of cutting-edge solutions designed to elevate your brand, streamline operations, and boost performance."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",          value: "300+",          title: "Satisfied Clients",          description: "Trusted by businesses worldwide.",          icon: Users,
        },
        {
          id: "metric-2",          value: "150%",          title: "Average ROI",          description: "On digital marketing campaigns.",          icon: TrendingUp,
        },
        {
          id: "metric-3",          value: "99%",          title: "Client Retention",          description: "Building lasting partnerships.",          icon: Building2,
        },
        {
          id: "metric-4",          value: "24/7",          title: "Support Availability",          description: "Always here for your needs.",          icon: Headphones,
        },
      ]}
      title="Driving Digital Success, Measurably"
      description="Our dedication to client growth is reflected in tangible results and continuous innovation."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      groups={[
        {
          id: "leadership",          groupTitle: "Leadership Team",          members: [
            {
              id: "team-1",              title: "Alex Chen",              subtitle: "CEO & Founder",              detail: "Visionary leader driving ACSAI's mission and strategy.",              imageSrc: "http://img.b2bpic.net/free-photo/engineer-solar-panels-plant-using-vr-optimize-layouts-using-cad-software_482257-119665.jpg",              imageAlt: "Alex Chen, CEO & Founder"},
            {
              id: "team-2",              title: "Sarah Lee",              subtitle: "Chief Technology Officer",              detail: "Architecting innovative solutions and overseeing technical excellence.",              imageSrc: "http://img.b2bpic.net/free-photo/office-worker-using-finance-graphs_23-2150408704.jpg",              imageAlt: "Sarah Lee, Chief Technology Officer"},
            {
              id: "team-3",              title: "Mark Johnson",              subtitle: "Head of Marketing",              detail: "Spearheading digital growth strategies and brand development.",              imageSrc: "http://img.b2bpic.net/free-photo/bearded-man-using-phone-videocall_482257-115110.jpg",              imageAlt: "Mark Johnson, Head of Marketing"},
            {
              id: "team-4",              title: "Emily White",              subtitle: "Lead AI Engineer",              detail: "Developing advanced AI automation and machine learning models.",              imageSrc: "http://img.b2bpic.net/free-photo/young-black-woman-office_641386-605.jpg",              imageAlt: "Emily White, Lead AI Engineer"},
          ]
        },
      ]}
      title="Meet Our Expert Team"
      description="Our diverse team of innovators, strategists, and technologists is dedicated to your success."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "testimonial-1",          name: "Jane Doe",          handle: "@TechInnovate",          testimonial: "ACSAI completely transformed our digital presence. Their marketing strategies are unparalleled, leading to a significant boost in our online engagement and conversions.",          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-work_23-2149097924.jpg",          imageAlt: "Jane Doe"},
        {
          id: "testimonial-2",          name: "John Smith",          handle: "@SaaSGrowth",          testimonial: "The AI automation solutions provided by ACSAI are a game-changer. Our operational efficiency has improved dramatically, saving us countless hours and resources.",          imageSrc: "http://img.b2bpic.net/free-photo/team-young-colleagues-having-meeting-cafe_273609-15658.jpg",          imageAlt: "John Smith"},
        {
          id: "testimonial-3",          name: "Emily White",          handle: "@LocalBizHero",          testimonial: "Our new website developed by ACSAI is simply fantastic. It's user-friendly, visually appealing, and has received incredible feedback from our customers. Highly recommend!",          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-female-shoppers-staring-accessories-shop-window-holding-shopping-bags-standing-store-outside-front-view-through-glass-window-shopping-concept_74855-11592.jpg",          imageAlt: "Emily White"},
        {
          id: "testimonial-4",          name: "David Brown",          handle: "@FutureTechInc",          testimonial: "ACSAI's branding expertise gave our startup the professional edge we needed. Their creative vision and execution truly captured our essence and set us apart.",          imageSrc: "http://img.b2bpic.net/free-photo/happy-smiling-man-winter-sweater-is-posing-photographer-studio_613910-13711.jpg",          imageAlt: "David Brown"},
        {
          id: "testimonial-5",          name: "Sarah Green",          handle: "@GlobalCorpSol",          testimonial: "Their business solutions are top-notch. ACSAI helped us navigate complex challenges with strategic insights and innovative approaches that yielded impressive results.",          imageSrc: "http://img.b2bpic.net/free-photo/happy-businessmen-colleagues-talking-with-each-other_171337-891.jpg",          imageAlt: "Sarah Green"},
        {
          id: "testimonial-6",          name: "Michael Lee",          handle: "@StartupSpark",          testimonial: "The team at ACSAI is brilliant! They understood our needs perfectly and delivered a robust web application that exceeded all expectations. A truly valuable partner.",          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-touching-face-mother_23-2147784513.jpg",          imageAlt: "Michael Lee"},
      ]}
      title="What Our Clients Say About ACSAI"
      description="Hear directly from businesses that have achieved remarkable success with our solutions."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",          title: "What industries and business sizes do you typically serve?",          content: "ACSAI collaborates with a wide spectrum of clients, ranging from dynamic startups and small-to-medium enterprises (SMEs) to large corporations across various sectors including e-commerce, technology, healthcare, finance, and professional services. Our adaptable strategies and bespoke solutions are designed to cater to diverse operational scales and industry-specific requirements, ensuring optimal growth and digital transformation for every partner."
        },
        {
          id: "faq-2",          title: "How does ACSAI ensure a high ROI for digital marketing efforts?",          content: "Our approach to digital marketing is rigorously data-driven. We initiate with a comprehensive audit, define precise KPIs aligned with your business objectives, and implement a multifaceted strategy encompassing SEO, SEM, social media, content marketing, and email campaigns. Continuous monitoring, A/B testing, and performance analysis allow us to optimize campaigns in real-time, ensuring maximum efficiency and a demonstrable return on your investment. We provide transparent, detailed reports that highlight progress and impact."
        },
        {
          id: "faq-3",          title: "What is the typical development process and timeline for a custom web or AI solution?",          content: "Our development process is structured yet flexible, typically following agile methodologies. It begins with discovery and requirements gathering, followed by design, development sprints, rigorous testing, and deployment. Post-launch, we offer ongoing support and maintenance. Timelines vary significantly based on project scope and complexity. A basic website might take 4-6 weeks, while an intricate AI-powered application could span several months. We provide clear project roadmaps and regular communication throughout the development cycle."
        },
        {
          id: "faq-4",          title: "What kind of post-launch support and maintenance does ACSAI offer?",          content: "ACSAI is committed to your long-term success. Our post-launch support includes a comprehensive maintenance package tailored to your needs, covering security updates, performance monitoring, bug fixes, and feature enhancements. We offer various support tiers, from ad-hoc assistance to dedicated retainer services, ensuring your digital assets remain secure, efficient, and up-to-date with the latest technologies. Our goal is to provide peace of mind and continuous operational excellence."
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businesswoman-working-laptop_23-2151953956.jpg"
      imageAlt="Customer service representative with holographic chatbot interface"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our services and approach."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
      tag="Let's Connect"
      title="Unlock Your Business Potential with ACSAI"
      description="Have a question or a project in mind? Our team is ready to provide tailored insights and solutions. Reach out to us, and let's start a conversation about how we can help your business thrive."
      inputPlaceholder="Your Email Address"
      buttonText="Get a Free Consultation"
      termsText="By clicking 'Get a Free Consultation', you agree to ACSAI's Privacy Policy and Terms of Service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="ACSAI"
      columns={[
        {
          title: "Our Services",          items: [
            {
              label: "Digital Marketing",              href: "#services"},
            {
              label: "Web Development",              href: "#services"},
            {
              label: "AI Automation",              href: "#services"},
            {
              label: "Branding & Design",              href: "#services"},
            {
              label: "Business Solutions",              href: "#services"},
          ],
        },
        {
          title: "Company",          items: [
            {
              label: "About Us",              href: "#about"},
            {
              label: "Our Team",              href: "#team"},
            {
              label: "Success Stories",              href: "#testimonials"},
            {
              label: "FAQ",              href: "#faq"},
            {
              label: "Contact Us",              href: "#contact"},
          ],
        },
        {
          title: "Resources",          items: [
            {
              label: "Blog",              href: "#"},
            {
              label: "Case Studies",              href: "#"},
            {
              label: "Support",              href: "#"},
          ],
        },
        {
          title: "Legal",          items: [
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Service",              href: "#"},
            {
              label: "Cookie Policy",              href: "#"},
          ],
        },
      ]}
      copyrightText="© 2024 ACSAI. All rights reserved. | Empowering Digital Futures"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
