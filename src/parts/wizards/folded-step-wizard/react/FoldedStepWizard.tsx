'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as FoldedStepWizardProps };
/** 実進捗のダイヤルから入力の読み取り列へ基準を通し、短い水平目次と同じ計器面で手順を進めるウィザード。 */
export default function FoldedStepWizard(props: WizardProps) {
  return <WizardView {...props} skin="folded-step-wizard" />;
}
