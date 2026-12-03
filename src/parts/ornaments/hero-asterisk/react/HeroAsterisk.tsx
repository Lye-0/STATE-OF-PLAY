'use client';
import React, { type HTMLAttributes } from 'react';
import '../styles.css';

export interface HeroAsteriskProps extends HTMLAttributes<HTMLDivElement> {
  paused?: boolean;
}

const markup = '<div class="or-stage" aria-hidden="true"><span class="hero-asterisk-mark"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" focusable="false"><path d="M50 4v92M4 50h92M17 17l66 66M17 83l66-66"/></svg></span></div>';

/** The decorative mark from the STATE OF PLAY hero. */
export default function HeroAsterisk({ paused = false, className = '', ...props }: HeroAsteriskProps) {
  const merged = `sop-ornament sop-hero-asterisk ${className}`.trim();
  return <div {...props} className={merged} data-paused={paused ? 'true' : 'false'} dangerouslySetInnerHTML={{ __html: markup }} />;
}
