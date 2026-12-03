'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as OpenPlanWizardProps };
/** 黒紫の現在入力室と下の実工程キーを一つの開口へ組み、完了・未到達は外の短い履歴として保持するウィザード。 */
export default function OpenPlanWizard(props: WizardProps) {
  return <WizardView {...props} skin="open-plan-wizard" />;
}
