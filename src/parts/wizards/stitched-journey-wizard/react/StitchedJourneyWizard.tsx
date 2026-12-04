'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as StitchedJourneyWizardProps };
/** 実際の項目名を入力値の隣の象嵌へ組み、工程の駒と記入する面を黄土と濃紺の一体の入力盤にするウィザード。 */
export default function StitchedJourneyWizard(props: WizardProps) {
  return <WizardView {...props} skin="stitched-journey-wizard" />;
}
