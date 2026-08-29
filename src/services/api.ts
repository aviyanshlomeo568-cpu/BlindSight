export type BlindSightState =
  | 'idle'
  | 'processing'
  | 'stable'
  | 'changed'
  | 'speaking'
  | 'paused'
  | 'error';

export type BlindSightResponse = {
  state: BlindSightState;
  description?: string;
};

export async function startOrienting(): Promise<BlindSightResponse> {
  return {
    state: 'processing',
  };
}

export async function getSceneStatus(): Promise<BlindSightResponse> {
  return {
    state: 'stable',
  };
}

export async function describePlace(): Promise<BlindSightResponse> {
  return {
    state: 'processing',
  };
}

export function stopOrienting() {
  // Real API connection will be added here later.
}