'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as RibbonStageWizardProps };
/** 灰白の説明列と朱の入力列を一つの作業グリッドに分け、短い工程帯で次へ進むウィザード。 */
export default function RibbonStageWizard(props: WizardProps) {
  return <WizardView {...props} skin="ribbon-stage-wizard" />;
}
