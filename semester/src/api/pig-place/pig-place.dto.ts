export type Place = {
  id: string;
  name: string;
  description: string;
  userId: string;
  owner: { email: string };
  _count: { pigs: number };
};
