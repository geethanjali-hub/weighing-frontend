const API_URL = 'https://weighing-backend.onrender.com/api';

export const fetchStats = async () => {
    const response = await fetch(`${API_URL}/dashboard/stats`);
    return response.json();
};

export const fetchTransactions = async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const response = await fetch(`${API_URL}/transactions?${query}`);
    return response.json();
};

export const fetchAlerts = async (resolved = false) => {
    const response = await fetch(`${API_URL}/alerts?resolved=${resolved}`);
    return response.json();
};

export const fetchScales = async () => {
    const response = await fetch(`${API_URL}/scales`);
    return response.json();
};

export const resolveAlert = async (alertId) => {
    const response = await fetch(`${API_URL}/alerts/${alertId}/resolve`, {
        method: 'POST'
    });
    return response.json();
};

export const fetchDailyReport = async () => {
    const response = await fetch(`${API_URL}/reports/daily`);
    return response.json();
};

export const fetchReport = async (endpoint) => {
    const response = await fetch(`${API_URL}${endpoint}`);
    return response.json();
};

export const ingestWeight = async (data) => {
    const response = await fetch(`${API_URL}/ingest/weight`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
};

export const ingestHeartbeat = async (scaleId) => {
    const response = await fetch(`${API_URL}/ingest/heartbeat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scale_id: scaleId })
    });
    return response.json();
};
