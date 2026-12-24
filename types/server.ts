export type ServerType = {
  game: string;
  name: string;
  manifestLocation: string | undefined;
  id: string;
  image: string | undefined;
  running: boolean;
  activePlayers: number;
  memoryUse: number;
  startTime: Date | null;
  endTime: Date | null;
  createdAt: Date;
};
