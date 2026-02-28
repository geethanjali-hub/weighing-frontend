import React, { useState, useEffect } from 'react';
import * as api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [statsData, txData, alertsData] = await Promise.all([
                api.fetchStats(),
                api.fetchTransactions(),
                api.fetchAlerts()
            ]);
            setStats(statsData);
            setTransactions(txData);
            setAlerts(alertsData);
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // 5s refresh
        return () => clearInterval(interval);
    }, []);

    if (loading && !stats) return <div className="loading">Loading dashboard...</div>;

    return (
        <div className="dashboard-view">
            <div className="header">
                <h1>Live Monitoring</h1>
                <div className="last-updated">
                    Last update: {new Date().toLocaleTimeString()}
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Active Scales</div>
                    <div className="stat-value" style={{ color: 'var(--success)' }}>{stats?.active_scales}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Inactive Scales</div>
                    <div className="stat-value" style={{ color: 'var(--error)' }}>{stats?.inactive_scales}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Total Transactions</div>
                    <div className="stat-value">{stats?.total_transactions_today}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Target Progress</div>
                    <div className="stat-value">{((stats?.total_transactions_today / stats?.target_scans) * 100).toFixed(1)}%</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Missing Transactions</div>
                    <div className="stat-value" style={{ color: stats?.missing_transactions_count > 0 ? 'var(--error)' : 'inherit' }}>
                        {stats?.missing_transactions_count}
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Highest Lot</div>
                    <div className="stat-value">{stats?.highest_lot || 'N/A'}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Highest Weight Scale</div>
                    <div className="stat-value">{stats?.highest_weight_scale || 'N/A'}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Target Scans</div>
                    <div className="stat-value">{stats?.target_scans}</div>
                </div>
            </div>

            {alerts.length > 0 && (
                <div className="alerts-section" style={{ marginBottom: '2rem' }}>
                    <h2 style={{ marginBottom: '1rem', color: 'var(--error)' }}>Active Alerts</h2>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Type</th>
                                    <th>Level</th>
                                    <th>Message</th>
                                    <th>Time</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {alerts.map(alert => (
                                    <tr key={alert.id}>
                                        <td><span className={`badge badge-${alert.level.toLowerCase() === 'critical' ? 'error' : 'warning'}`}>{alert.type}</span></td>
                                        <td>{alert.level}</td>
                                        <td>{alert.message}</td>
                                        <td>{new Date(alert.timestamp).toLocaleTimeString()}</td>
                                        <td>
                                            <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem' }} onClick={() => api.resolveAlert(alert.id).then(fetchData)}>
                                                Resolve
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <div className="table-section">
                <h2 style={{ marginBottom: '1rem' }}>Overview of Entries</h2>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Trans #</th>
                                <th>Scale ID</th>
                                <th>Serial Number</th>
                                <th>Product</th>
                                <th>Weight</th>
                                <th>Unit</th>
                                <th>Lot #</th>
                                <th>Tracking ID</th>
                                <th>Operator</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map(tx => (
                                <tr key={tx.id}>
                                    <td>{new Date(tx.date).toLocaleString()}</td>
                                    <td>{tx.transaction_number}</td>
                                    <td>{tx.scale_id}</td>
                                    <td>{tx.scale_serial_number}</td>
                                    <td>{tx.product_name}</td>
                                    <td className={tx.weight > 100 ? 'abnormal-weight' : ''}>{tx.weight}</td>
                                    <td>{tx.unit}</td>
                                    <td>{tx.lot_number}</td>
                                    <td><code>{tx.tracking_id}</code></td>
                                    <td>{tx.operator}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
