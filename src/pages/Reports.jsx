import React, { useState, useEffect } from 'react';
import * as api from '../services/api';

const Reports = () => {
    const [dailyReport, setDailyReport] = useState([]);
    const [scalePerformance, setScalePerformance] = useState([]);
    const [operatorReport, setOperatorReport] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [daily, scales, operators] = await Promise.all([
                api.fetchDailyReport(),
                api.fetchReport('/reports/scale_performance'),
                api.fetchReport('/reports/operator_report')
            ]);
            setDailyReport(daily);
            setScalePerformance(scales);
            setOperatorReport(operators);
        } catch (error) {
            console.error('Failed to fetch reports', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleExport = () => {
        window.open('http://localhost:8000/api/export/transactions/csv', '_blank');
    };

    if (loading) return <div className="loading">Loading reports...</div>;

    return (
        <div className="reports-view">
            <div className="header">
                <h1>Production Reports</h1>
                <button className="btn btn-primary" onClick={handleExport}>
                    Export All Transactions (CSV)
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Total Production Lots</div>
                    <div className="stat-value">{dailyReport.length}</div>
                </div>
            </div>

            <div className="table-section">
                <h2>Daily Production Summary</h2>
                <div className="table-container" style={{ marginTop: '1rem' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Count</th>
                                <th>Total Weight</th>
                                <th>Avg Weight</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dailyReport.map(row => (
                                <tr key={row.date}>
                                    <td>{row.date}</td>
                                    <td>{row.count}</td>
                                    <td>{row.total_weight.toFixed(2)} Kg</td>
                                    <td>{row.count > 0 ? (row.total_weight / row.count).toFixed(2) : '0.00'} Kg</td>
                                </tr>
                            ))}
                            {dailyReport.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center' }}>No data available</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="table-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                <div className="table-section">
                    <h2>Scale Performance</h2>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Scale ID</th>
                                    <th>Count</th>
                                    <th>Total Weight</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scalePerformance.map(row => (
                                    <tr key={row.scale_id}>
                                        <td>{row.scale_id}</td>
                                        <td>{row.count}</td>
                                        <td>{row.total_weight.toFixed(2)} Kg</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="table-section">
                    <h2>Operator Performance</h2>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Operator</th>
                                    <th>Count</th>
                                    <th>Total Weight</th>
                                </tr>
                            </thead>
                            <tbody>
                                {operatorReport.map(row => (
                                    <tr key={row.operator}>
                                        <td>{row.operator}</td>
                                        <td>{row.count}</td>
                                        <td>{row.total_weight.toFixed(2)} Kg</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                * Additional formats (PDF/Excel) available in professional edition.
            </div>
        </div>
    );
};

export default Reports;
