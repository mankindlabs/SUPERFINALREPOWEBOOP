import React from 'react';
import Link from '@docusaurus/Link';
import {
  ChatMultipleRegular,
  LiveRegular,
  MicRegular,
  VideoRegular,
} from '@fluentui/react-icons';
import ThemedImage from '@theme/ThemedImage';
import clsx from 'clsx';

const PRODUCTS = [
  {
    title: 'AI Research',
    link: '/ai-research',
    icon: VideoRegular,
    lightImage: '/static/landing-page/hero/video-graphic.png',
    darkImage: '/static/landing-page/hero/video-graphic-dark.png',
    text: 'Explore our cutting-edge AI research methodologies, frameworks, and findings in natural language processing, computer vision, and more.',
  },
  {
    title: 'Computer Science Research',
    link: '/cs-research',
    icon: ChatMultipleRegular,
    lightImage: '/static/landing-page/hero/video-graphic.png',
    darkImage: '/static/landing-page/hero/video-graphic-dark.png',
    text: 'Dive into algorithms, data structures, and computational theory research that forms the foundation of modern computing systems.',
  },
  {
    title: 'Data Science Research',
    link: '/data-science',
    icon: MicRegular,
    lightImage: '/static/landing-page/hero/voice-graphic.png',
    darkImage: '/static/landing-page/hero/voice-graphic-dark.png',
    text: 'Discover our data analysis techniques, statistical models, and visualization tools for extracting insights from complex datasets.',
  },
  {
    title: 'Generative AI Research',
    link: '/generative-ai',
    icon: ChatMultipleRegular,
    lightImage: '/static/landing-page/hero/livestream-graphic.png',
    darkImage: '/static/landing-page/hero/livestream-graphic-dark.png',
    text: 'Explore our work in generative models, creative AI, and synthetic data generation for innovative applications.',
  },
  {
    title: 'Neural Networks Research',
    link: '/neural-networks',
    icon: LiveRegular,
    lightImage: '/static/landing-page/hero/livestream-graphic.png',
    darkImage: '/static/landing-page/hero/livestream-graphic-dark.png',
    text: 'Delve into our neural architecture research, training methodologies, and optimization techniques for advanced AI systems.',
  },
  // Coming soon - uncomment when docs are ready
  // {
  //   title: 'Natural Language Processing Research',
  //   link: '/nlp-research',
  //   icon: ChatMultipleRegular,
  //   lightImage: '/static/landing-page/hero/video-graphic.png',
  //   darkImage: '/static/landing-page/hero/video-graphic-dark.png',
  //   text: 'Discover our research in language understanding, generation, translation, and sentiment analysis for human-computer interaction.',
  // },
  // {
  //   title: 'Computer Vision Research',
  //   link: '/cv-research',
  //   icon: VideoRegular,
  //   lightImage: '/static/landing-page/hero/livestream-graphic.png',
  //   darkImage: '/static/landing-page/hero/livestream-graphic-dark.png',
  //   text: 'Explore our work in image recognition, object detection, scene understanding, and visual reasoning systems.',
  // },
  // {
  //   title: 'Machine Learning Research',
  //   link: '/ml-research',
  //   icon: LiveRegular,
  //   lightImage: '/static/landing-page/hero/voice-graphic.png',
  //   darkImage: '/static/landing-page/hero/voice-graphic-dark.png',
  //   text: 'Learn about our research in supervised, unsupervised, and reinforcement learning algorithms and applications.',
  // },
  // {
  //   title: 'Deep Learning Research',
  //   link: '/deep-learning',
  //   icon: MicRegular,
  //   lightImage: '/static/landing-page/hero/video-graphic.png',
  //   darkImage: '/static/landing-page/hero/video-graphic-dark.png',
  //   text: 'Dive into our research on deep neural networks, representation learning, and transfer learning techniques.',
  // },
];

function HeroProduct({
  link,
  title,
  icon: Icon,
  text,
  lightImage,
  darkImage,
}: (typeof PRODUCTS)[0]) {
  return (
    <Link
      to={link}
      style={{
        borderWidth: '1px',
      }}
      className={clsx(
        'hero-card group cursor-pointer overflow-clip rounded-3xl from-primary/30 via-transparent to-transparent text-black transition-all hover:bg-gradient-to-tr hover:text-primary hover:no-underline dark:text-white',
        'w-[90vw] border-secondary-700 bg-secondary-900 hover:!border-primary dark:border-secondary-800 sm:w-[440px]',
      )}
    >
      <div className="p-6 !pb-0">
        <h3 className="mb-1.5 flex items-center gap-3 font-jakarta group-hover:text-primary">
          <Icon className="h-7 w-7" />
          <div>
            {title}
            {/* {beta && <span className="font-normal text-text-400"> (Beta)</span>} */}
          </div>
        </h3>
        <p className="mb-0 text-sm text-zinc-400">{text}</p>
      </div>
      <ThemedImage
        sources={{
          light: lightImage,
          dark: darkImage,
        }}
        alt={title}
        className="mt-1 w-full transition-transform group-hover:scale-110"
      />
    </Link>
  );
}

export default function HeroSection() {
  return (
    <div className="noise-bg pb-14">
      <section className="hero-section no-underline-links px-4 pt-16 lg:py-0">
        <div className="flex flex-col items-center justify-between py-14">
          <ThemedImage 
            sources={{
              light: '/img/mankind/icon.png',
              dark: '/img/mankind/icon_dark.png',
            }}
            alt="Mankind Research Icon" 
            className="mb-4 w-24 h-24"
          />
          <h2 className="mb-4 font-jakarta text-5xl font-bold">
            Mankind Research
          </h2>
          <p className="max-w-xl text-center text-text-400">
            Since 2014 Mankind has been pioneering research in computer science and continues to develop and push the envelope of research. Our interdisciplinary approach combines artificial intelligence, data science, and neural networks to solve complex problems and advance the frontiers of technology. With a focus on innovation and practical applications, our research teams collaborate across domains to create transformative solutions for real-world challenges.
          </p>
        </div>
      </section>

      <div className="container mx-auto">
        <section className="hero-cards-container">
          {PRODUCTS.map((product) => (
            <HeroProduct {...product} key={product.title} />
          ))}
        </section>
      </div>
    </div>
  );
}
