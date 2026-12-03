'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as BlueprintStageWizardProps };
/** 柔らかな成形面を項目名と入力の実操作へ使い、浅い押し縁が工程から次の操作まで続くウィザード。 */
export default function BlueprintStageWizard(props: WizardProps) {
  return <WizardView {...props} skin="blueprint-stage-wizard" />;
}
