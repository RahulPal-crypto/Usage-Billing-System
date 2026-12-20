export default function StatsBar({ resources, sessions, bills }) {
    const totalRevenue = bills.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
    const totalCapacity = resources.reduce((sum, r) => sum + Number(r.capacity || 0), 0);
    const activeSlots = resources.reduce((sum, r) => sum + Number(r.activeCount || 0), 0);

    return (
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-label">Total Resources</div>
                <div className="stat-value">{resources.length}</div>
            </div>
            <div className="stat-card">
                <div className="stat-label">Slots Occupied</div>
                <div className="stat-value">
                    {activeSlots} / {totalCapacity}
                </div>
            </div>
            <div className="stat-card">
                <div className="stat-label">Active Sessions</div>
                <div className="stat-value">{sessions.length}</div>
            </div>
            <div className="stat-card">
                <div className="stat-label">Total Revenue</div>
                <div className="stat-value revenue">₹{totalRevenue}</div>
            </div>
        </div>
    );
}
