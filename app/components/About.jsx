'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { assets, infoList } from '@/assets/assets';
import { gsap, useGSAP } from '../lib/gsap';
import { motionOk, revealLines } from '../lib/reveal';

const About = () => {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        revealLines('.about-title');
        gsap.fromTo(
          '.about-frame',
          { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-frame',
              start: 'top 92%',
              end: 'top 40%',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          '.about-img',
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="about"
      className="relative z-10 -mt-10 scroll-mt-0 rounded-t-[2.5rem] bg-ground px-4 pt-20 pb-24 sm:px-8 sm:pt-28 lg:pb-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="about-frame relative aspect-[4/5] overflow-hidden rounded-3xl bg-panel lg:sticky lg:top-24">
            <Image
              src={assets.user_image}
              alt="Muhammad Muzammil"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="about-img object-cover object-[50%_30%]"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="label text-muted">About me</p>
          <h2 className="about-title display mt-5 text-[clamp(2.4rem,6vw,5.5rem)]">
            From C++ to every screen
          </h2>
          <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed sm:text-xl">
            <p>
              I&apos;m Muzammil, a full-stack engineer based in Lahore. I build
              web, mobile and desktop applications, and I work across the
              frontend, backend and deployment.
            </p>
            <p>
              Most recently I built an online store for a client, including
              checkout, order tracking, stock management and an admin panel. In
              2025 I interned as a software engineer at Greyloops, working on
              MERN and Next.js applications.
            </p>
            <p>
              My other projects include Byters, a restaurant review platform
              with a website and mobile app, built with a team; Marginalia, a
              co-developed desktop app for reading and annotating documents; and
              AirBeam, an end-to-end encrypted file sharing service.
            </p>
            <p>
              I started programming with C++ and have a solid foundation in data
              structures, databases and API design. I use AI-assisted tools in
              my daily workflow and review and test the code they produce.
            </p>
            <p>
              I am completing my BS in Computer Science at UMT Lahore. Outside
              of work, I build and repair PCs and enjoy indie games.
            </p>
          </div>

          <h3 className="label mt-14 text-muted">Skills</h3>
          <dl className="mt-4 border-t border-line">
            {infoList.map(({ title, description }) => (
              <div
                key={title}
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <dt className="label pt-1 text-muted">{title}</dt>
                <dd className="text-lg">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default About;
