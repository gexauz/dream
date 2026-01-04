import { API_URL } from '../config';

export const fetchDashboardStats = async () => {
  const res = await fetch(`${API_URL}/getDashboardStats.php`);
  if (!res.ok) throw new Error('Network Error');
  return await res.json();
};
