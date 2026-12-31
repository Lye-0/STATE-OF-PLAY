'use client';
import React, { type CSSProperties } from 'react';
import { useSimpleToggle, type SimpleToggleProps } from '../../../../shared/use-simple-toggle';
import '../styles.css';
const config = {
  "id": "camber-strip-toggle",
  "name": "Camber Strip Toggle",
  "initial": false,
  "stiffness": 270,
  "damping": 23,
  "tone": 631,
  "travel": 102
};
/** 弓なりの板ばねが傾くと、下の金色の接点も反対側へ滑る。 */
export default function CamberStripToggle(props: SimpleToggleProps) {
  const {element, checked} = useSimpleToggle(config, props);
  const {checked: _checked, defaultChecked: _initial, onCheckedChange: _change, className = '', ...buttonProps} = props;
  return <button {...buttonProps} ref={element} type="button" role="switch" aria-label={props['aria-label'] ?? 'Camber Strip Toggle トグル'} aria-checked={checked} className={`sop-toggle sop-camber-strip-toggle ${className}`}>
    <span className="switch-art" aria-hidden="true"><span className="x-bed"></span><span className="x-piece"></span><span className="x-sign"></span><span className="x-detail"></span></span>
<span className="x-state" aria-hidden="true"><span>OFF</span><span>ON</span></span></button>;
}
