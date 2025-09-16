
export type CameraAngle =
  | 'Plano general'
  | 'Plano medio'
  | 'Primer plano'
  | 'Plano lateral'
  | 'Plano cenital'
  | 'Plano trasero';

export interface GeneratedImage {
  angle: CameraAngle;
  imageUrl: string;
}
