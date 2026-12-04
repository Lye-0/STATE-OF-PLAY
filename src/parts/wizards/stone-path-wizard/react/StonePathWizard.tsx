'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as StonePathWizardProps };
/** 黒鉛色の平面と鮮明な黄色を使い、角を落とした工程の輪郭と細い接続だけで位置を示すウィザード。 */
export default function StonePathWizard(props: WizardProps) {
  return <WizardView {...props} skin="stone-path-wizard" />;
}
