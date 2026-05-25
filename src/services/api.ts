const API_BASE = 'http://localhost:5000';

export interface Request {
  id: string;
  name: string;
  area: string;
  situation: string;
  urgency: 'High' | 'Medium' | 'Low';
  status: 'pending' | 'resolved';
  timestamp: string;
}

export const submitRequest = async (data: Omit<Request, 'id' | 'status' | 'timestamp'>) => {
  const res = await fetch(`${API_BASE}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export const fetchRequests = async (): Promise<Request[]> => {
  const res = await fetch(`${API_BASE}/requests`);
  if (!res.ok) throw new Error('Fetch failed');
  return res.json();
};

export const resolveRequest = async (id: string) => {
  const res = await fetch(`${API_BASE}/resolve/${id}`, { method: 'PUT' });
  if (!res.ok) throw new Error('Resolve failed');
  return res.json();
};

export const getStats = async () => {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Stats failed');
  return res.json();
};