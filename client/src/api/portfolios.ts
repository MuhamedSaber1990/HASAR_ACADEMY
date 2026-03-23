import { api } from './client';

export interface Portfolio {
  id: number;
  title: string;
  description?: string;
  images?: string[];
  links?: Record<string, string>;
  createdAt: string;
  user: {
    id: number;
    name: string;
    avatarUrl?: string;
  };
}

export interface PortfolioListResponse {
  portfolios: Portfolio[];
}

export interface UserPortfolio {
  id: number;
  title: string;
  description?: string;
  images?: string[];
  links?: Record<string, string>;
  createdAt: string;
}

export const portfoliosApi = {
  list: () => api.get<PortfolioListResponse>('/portfolios'),

  getByUser: (userId: number) =>
    api.get<{ portfolios: UserPortfolio[] }>(`/portfolios/user/${userId}`),

  create: (data: { title: string; description?: string; images?: string[]; links?: Record<string, string> }) =>
    api.post<{ portfolio: Portfolio }>('/portfolios', data),

  update: (id: number, data: Partial<{ title: string; description?: string; images?: string[]; links?: Record<string, string> }>) =>
    api.patch<{ portfolio: Portfolio }>(`/portfolios/${id}`, data),

  delete: (id: number) =>
    api.delete<void>(`/portfolios/${id}`),
};
