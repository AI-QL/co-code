import * as React from 'react';
import { useMainLoopModel } from '../../hooks/useMainLoopModel.js';
import { useAppState } from '../../state/AppState.js';
import { Box, Text } from '../../ink.js';
import { getEffortSuffix } from '../../utils/effort.js';
import { hasConfiguredModel } from '../../utils/logoV2Utils.js';
import { renderModelSetting } from '../../utils/model/model.js';
import { AnimatedAsterisk } from './AnimatedAsterisk.js';

// Restoration note: this used to render the "KiraKiraDokiDoki!" promo line.
// It now shows the current model name in the same spot (below the logo).
export function KirakiraNotice() {
  const model = useMainLoopModel();
  const effortValue = useAppState(s => s.effortValue);
  const configured = hasConfiguredModel();
  const label = configured
    ? renderModelSetting(model) + getEffortSuffix(model, effortValue)
    : 'No model';
  return <Box paddingLeft={2}><AnimatedAsterisk char="☆" /><Text dimColor={true}>{" "}{label}</Text></Box>;
}

// Kept for VoiceModeNotice, which hides itself while the old promo was visible.
// The promo is gone, so this is always false.
export function shouldShowKirakiraNotice(): boolean {
  return false;
}
