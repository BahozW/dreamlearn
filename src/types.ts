export type CategoryNode = {
  id: string;
  name: string;
  description?: string;
  children?: CategoryNode[];
};

export type Category = {
  id: string;
  name: string;
  description?: string;
};

export type Guide = {
  id: string;
  title: string;
  category: string;
  summary: string;
  steps: string[];
  images?: string[];
  videoUrl?: string;
  updatedAt?: string;
};
