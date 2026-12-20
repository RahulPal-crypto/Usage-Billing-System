export default function ResourceTable({ resources, onDelete }) {
    return (
        <section className="card">
            <h2>Resources &amp; Capacity</h2>
            {resources.length === 0 ? (
                <p className="empty">No resources added yet. Create one above to get started.</p>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Occupancy</th>
                                <th>Status</th>
                                <th>Services (1st Hr / Addl Hr)</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {resources.map((r) => {
                                const pct = r.capacity ? Math.round((r.activeCount / r.capacity) * 100) : 0;
                                const isFull = r.activeCount >= r.capacity;
                                const barClass = isFull ? 'full' : pct >= 70 ? 'warn' : '';

                                return (
                                    <tr key={r._id}>
                                        <td>
                                            <strong>{r.name}</strong>
                                        </td>
                                        <td>
                                            <span className="badge">{r.type.replace('_', ' ')}</span>
                                        </td>
                                        <td>
                                            <div>
                                                {r.activeCount} / {r.capacity} used
                                            </div>
                                            <div className="progress-track">
                                                <div
                                                    className={`progress-fill ${barClass}`}
                                                    style={{ width: `${Math.min(100, pct)}%` }}
                                                />
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${isFull ? 'full' : 'ok'}`}>
                                                {isFull ? 'Full' : `${r.capacity - r.activeCount} Free`}
                                            </span>
                                        </td>
                                        <td>
                                            {r.services.length === 0 ? (
                                                <span className="empty">No services yet</span>
                                            ) : (
                                                r.services.map((s) => (
                                                    <span key={s._id} className="rate-chip">
                                                        {s.name}: 1st hr ₹{s.firstHourRate} • Addl hr ₹{s.additionalHourRate}
                                                    </span>
                                                ))
                                            )}
                                        </td>
                                        <td>
                                            <button className="danger" onClick={() => onDelete(r._id)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
