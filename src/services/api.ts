const API_URL = 'http://localhost:3000';

export const fetchSchedules = async () => {
    const responce = await fetch(`${API_URL}/api/schedules`);
    if (!responce.ok) throw new Error('Failed to fetch schedules');
    return responce.json();
}


