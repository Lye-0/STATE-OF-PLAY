'use client';
import React, { type CSSProperties } from 'react';
import { useSimpleToggle, type SimpleToggleProps } from '../../../../shared/use-simple-toggle';
import '../styles.css';
const config = {
  "id": "periscope-toggle",
  "name": "Periscope Toggle",
  "initial": false,
  "stiffness": 270,
  "damping": 23,
  "tone": 631,
  "vertical": true,
  "reverse": true,
  "travel": 56
};
/** 覗き窓を上げると水平線と朝日が現れる。真鍮のつまみがシャッターと一緒に移動する。 */
export default function PeriscopeToggle(props: SimpleToggleProps) {
  const {element, checked} = useSimpleToggle(config, props);
  const {checked: _checked, defaultChecked: _initial, onCheckedChange: _change, className = '', ...buttonProps} = props;
  return <button {...buttonProps} ref={element} type="button" role="switch" aria-label={props['aria-label'] ?? 'Periscope Toggle トグル'} aria-checked={checked} className={`sop-toggle sop-periscope-toggle ${className}`}>
    <span className="switch-art" aria-hidden="true"><span className="x-bed"></span><span className="x-piece"></span><span className="x-sign"></span><span className="x-detail"></span></span>
<span className="x-state" aria-hidden="true"><span>OFF</span><span>ON</span></span></button>;
}
