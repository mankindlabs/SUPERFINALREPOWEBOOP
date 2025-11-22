import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import { Linkedin, Youtube, Github } from '@styled-icons/boxicons-logos';
import { XIcon } from '@site/src/icons';
import BrowserOnly from '@docusaurus/BrowserOnly';
import ThemedImage from '@theme/ThemedImage';

const researchAreas = [
  {
    name: 'AI Research',
    href: '/ai-research',
  },
  {
    name: 'Computer Science Research',
    href: '/cs-research',
  },
  {
    name: 'Data Science Research',
    href: '/data-science',
  },
  {
    name: 'Generative AI Research',
    href: '/generative-ai',
  },
  {
    name: 'Neural Networks Research',
    href: '/neural-networks',
  },
  {
    name: 'Research Topics',
    isAccordion: true,
    content: [
      {
        name: 'Natural Language Processing',
        href: '/ai-research/nlp',
      },
      {
        name: 'Computer Vision',
        href: '/ai-research/computer-vision',
      },
      {
        name: 'Machine Learning',
        href: '/ai-research/machine-learning',
      },
      {
        name: 'Deep Learning',
        href: '/ai-research/deep-learning',
      },
      {
        name: 'Reinforcement Learning',
        href: '/ai-research/reinforcement-learning',
      },
    ],
  },
];

const resources = [
  {
    name: 'Research Papers',
    href: 'https://mankindlabs.ai/research',
  },
  {
    name: 'Documentation',
    href: '/',
  },
  {
    name: 'Publications',
    href: 'https://mankindlabs.ai/publications',
  },
  {
    name: 'API Reference',
    href: '/api',
  },
  {
    name: 'Guides',
    href: '/guides',
  },
  {
    name: 'Tools',
    isAccordion: true,
    content: [
      {
        name: 'Data Analysis Tools',
        href: 'https://mankindlabs.ai/tools/data-analysis',
      },
      {
        name: 'ML Model Training',
        href: 'https://mankindlabs.ai/tools/ml-training',
      },
      {
        name: 'Visualization Tools',
        href: 'https://mankindlabs.ai/tools/visualization',
      },
      {
        name: 'Research Frameworks',
        href: 'https://mankindlabs.ai/tools/frameworks',
      },
    ],
  },
];

const applications = [
  { name: 'Healthcare', href: 'https://mankindlabs.ai/applications/healthcare' },
  { name: 'Finance', href: 'https://mankindlabs.ai/applications/finance' },
  { name: 'Education', href: 'https://mankindlabs.ai/applications/education' },
  { name: 'Manufacturing', href: 'https://mankindlabs.ai/applications/manufacturing' },
  { name: 'Retail', href: 'https://mankindlabs.ai/applications/retail' },
  { name: 'Transportation', href: 'https://mankindlabs.ai/applications/transportation' },
  { name: 'Energy', href: 'https://mankindlabs.ai/applications/energy' },
];

const company = [
  { name: 'About Us', href: 'https://mankindlabs.ai/about' },
  { name: 'Team', href: 'https://mankindlabs.ai/team' },
  { name: 'Blog', href: 'https://mankindlabs.ai/blog' },
  { name: 'Careers', href: 'https://mankindlabs.ai/careers' },
  { name: 'Contact Us', href: 'https://mankindlabs.ai/contact' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Research Ethics', href: 'https://mankindlabs.ai/ethics' },
];

// Partnerships section removed as requested

function Safety({ className }) {
  return (
    <div
      className={clsx(
        'flex flex-wrap items-center gap-2 text-xs text-gray-500',
        className
      )}
    >
      <span className="font-semibold">Pioneering Research Since 2014</span>
      <div className="ml-2 flex items-center gap-2">
        <span className="rounded-full bg-[#F1F5F9] px-2 py-1 dark:bg-[#0a1929]">
          AI Ethics Compliant
        </span>
        <span className="rounded-full bg-[#F1F5F9] px-2 py-1 dark:bg-[#0a1929]">
          Open Research
        </span>
        <span className="rounded-full bg-[#F1F5F9] px-2 py-1 dark:bg-[#0a1929]">
          GDPR Compliant
        </span>
      </div>
    </div>
  );
}

function Status({ className }) {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <span className="h-2 w-2 rounded-full bg-green-500"></span>
      <span className="text-sm text-gray-500 dark:text-[#999]">
        All Research Systems Operational
      </span>
    </div>
  );
}

function Links({ name, links, isAccordion }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <p className="font-jakarta text-base font-semibold">{name}</p>
      <ul className="flex flex-col gap-3">
        {links.map((link, idx) => {
          if (link.isAccordion) {
            return (
              <li key={idx}>
                <button
                  className="flex items-center gap-1 text-gray-500 hover:text-black dark:text-[#999] dark:hover:text-[#4a90e2]"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span>{link.name}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={clsx(
                      'h-4 w-4 transition-transform',
                      isOpen ? 'rotate-180' : ''
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isOpen && (
                  <ul className="mt-2 flex flex-col gap-2 pl-2">
                    {link.content.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          href={item.href}
                          className="text-gray-500 hover:text-black dark:text-[#999] dark:hover:text-[#4a90e2]"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          }

          return (
            <li key={idx}>
              <Link
                href={link.href}
                className="text-gray-500 hover:text-black dark:text-[#999] dark:hover:text-[#4a90e2]"
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#F4F7FF] dark:bg-[#0a1929]">
      <div className="mx-auto flex w-full max-w-[1080px] flex-col px-6 py-12">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <ThemedImage
            alt="Mankind Research"
            className="footer-logo"
            sources={{
              light: '/img/mankind/light.png',
              dark: '/img/mankind/dark.png',
            }}
          />

          <Safety className="hidden lg:flex" />
          <BrowserOnly>
            {() => {
              return <Status className="hidden lg:flex" />;
            }}
          </BrowserOnly>
        </div>

        <div className="grid grid-cols-2 gap-6 gap-y-12 md:justify-between lg:flex lg:flex-wrap">
          <Links name="Research Areas" links={researchAreas} />
          <Links name="Resources" links={resources} />
          <Links name="Applications" links={applications} />
          <Links name="Company" links={company} />
        </div>

        <hr className="my-12 !bg-gray-300 dark:!bg-[#1e3a5f]" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <BrowserOnly>
            {() => {
              return <Status className="hidden lg:flex" />;
            }}
          </BrowserOnly>
          <Safety className="flex w-full max-w-full lg:hidden" />

          <div className="flex flex-wrap gap-2 text-sm text-gray-500">
            <Link
              href="https://mankindlabs.ai/privacy"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#4a90e2]"
            >
              Privacy Policy
            </Link>
            &bull;
            <Link
              href="https://mankindlabs.ai/terms"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#4a90e2]"
            >
              Terms of Service
            </Link>
            &bull;
            <Link
              href="https://mankindlabs.ai/ethics"
              className="text-inherit hover:text-black hover:underline dark:text-[#999] dark:hover:text-[#4a90e2]"
            >
              Research Ethics
            </Link>
            &bull;
            <span className="text-inherit dark:text-[#999]">
              &copy; {new Date().getFullYear()} Mankind Research
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/mankindlabs"
              aria-label="Mankind Research GitHub"
            >
              <Github className="h-7 w-7 text-zinc-400 hover:text-primary" />
            </Link>
            <Link
              href="https://linkedin.com/company/mankindlabs"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-7 w-7 text-zinc-400 hover:text-primary" />
            </Link>
            <Link href="https://twitter.com/mankindlabs" aria-label="Twitter">
              <XIcon className="h-7 w-7 text-zinc-400 hover:text-primary" />
            </Link>
            <Link
              href="https://youtube.com/c/mankindlabs"
              aria-label="Mankind Research YouTube Channel"
            >
              <Youtube className="h-7 w-7 text-zinc-400 hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
