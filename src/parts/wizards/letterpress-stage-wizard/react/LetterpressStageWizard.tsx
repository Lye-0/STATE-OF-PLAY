'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as LetterpressStageWizardProps };
/** 細い工程の封印と実際の記入紙・送り印を一体に組み、完了までの操作を同じ書類面で読むウィザード。 */
export default function LetterpressStageWizard(props: WizardProps) {
  return <WizardView {...props} skin="letterpress-stage-wizard" />;
}
