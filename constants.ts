
import { CameraAngle } from './types';

interface AngleInfo {
  id: CameraAngle;
  prompt: string;
}

export const CAMERA_ANGLES: AngleInfo[] = [
  { id: 'Plano general', prompt: 'a wide shot of the scene' },
  { id: 'Plano medio', prompt: 'a medium shot of the main subject' },
  { id: 'Primer plano', prompt: 'a close-up shot of the main subject' },
  { id: 'Plano lateral', prompt: 'a side view shot of the scene' },
  { id: 'Plano cenital', prompt: 'a top-down shot from directly above (overhead view)' },
  { id: 'Plano trasero', prompt: 'a shot from the back of the main subject (rear view)' },
];
