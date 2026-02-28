import React, { useState } from 'react';

import * as api from '../services/api';

const ScaleSimulator = () => {
    const [scaleId, setScaleId] = useState('SC-01');
    const [transactionNumber, setTransactionNumber] = useState(101);
    const [product, setProduct] = useState('Product A');

    const sendWeight = async (skip = false) => {
        const txNum = skip ? transactionNumber + 3 : transactionNumber;
        await api.ingestWeight({
            scale_id: scaleId,
            transaction_number: txNum,
            weight: (Math.random() * 10 + 1).toFixed(2),
            unit: 'Kg',
            lot_number: 'LOT-' + new Date().getFullYear(),
            product_name: product,
            tracking_id: 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            scale_serial_number: 'SN-' + scaleId,
            model_number: 'SIM-2024'
        });
        setTransactionNumber(txNum + 1);
    };

    const sendHeartbeat = async () => {
        await api.ingestHeartbeat(scaleId);
    };

    return (
        <div className="stat-card" style={{ marginTop: '2rem', borderStyle: 'dashed' }}>
            <h3 style={{ marginBottom: '1rem' }}>Scale Simulator (Dev Tool)</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <input
                    className="input"
                    value={scaleId}
                    onChange={e => setScaleId(e.target.value)}
                    placeholder="Scale ID"
                />
                <input
                    className="input"
                    value={product}
                    onChange={e => setProduct(e.target.value)}
                    placeholder="Product Name"
                />
                <button className="btn btn-primary" onClick={() => sendWeight()}>
                    Send Weight
                </button>
                <button className="btn btn-primary" style={{ backgroundColor: '#ef4444' }} onClick={() => sendWeight(true)}>
                    Skip & Send (Test Alert)
                </button>
                <button className="btn btn-primary" style={{ backgroundColor: '#10b981' }} onClick={sendHeartbeat}>
                    Send Heartbeat
                </button>
            </div>
        </div>
    );
};

export default ScaleSimulator;
