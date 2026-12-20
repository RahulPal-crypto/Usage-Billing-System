import { useEffect, useState } from 'react';

function formatElapsed(startTime, now) {
    const totalSeconds = Math.max(0, Math.floor((now - new Date(startTime).getTime()) / 1000));
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
}

export default function ActiveSessionsTable({ sessions, onStop }) {
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        if (sessions.length === 0) return;
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, [sessions.length]);

    return (
        <section className="card">
            <h2>Active Usage Sessions (Time Tracking Only)</h2>
            {sessions.length === 0 ? (
                <p className="empty">No active sessions right now.</p>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Resource</th>
                                <th>Service</th>
                                <th>Started At</th>
                                <th>Elapsed Time</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sessions.map((s) => (
                                <tr key={s._id}>
                                    <td>
                                        <strong>{s.userName}</strong>
                                    </td>
                                    <td>{s.resourceName}</td>
                                    <td>{s.serviceName}</td>
                                    <td>{new Date(s.startTime).toLocaleString()}</td>
                                    <td>
                                        <span className="timer">{formatElapsed(s.startTime, now)}</span>
                                    </td>
                                    <td>
                                        <button className="danger" onClick={() => onStop(s._id)}>
                                            Stop &amp; Bill
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
