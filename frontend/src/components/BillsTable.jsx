export default function BillsTable({ bills }) {
    return (
        <section className="card">
            <h2>Generated Bills (INR ₹)</h2>
            {bills.length === 0 ? (
                <p className="empty">No bills generated yet.</p>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Resource</th>
                                <th>Service</th>
                                <th>Duration</th>
                                <th>Billed Hours</th>
                                <th>Breakdown</th>
                                <th>Total (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bills.map((b) => (
                                <tr key={b._id}>
                                    <td>
                                        <strong>{b.userName}</strong>
                                    </td>
                                    <td>{b.resourceName}</td>
                                    <td>{b.serviceName}</td>
                                    <td>{b.durationMinutes} min</td>
                                    <td>{b.billedHours} hr</td>
                                    <td>
                                        ₹{b.firstHourCharge} + ₹{b.additionalHoursCharge}
                                    </td>
                                    <td>
                                        <strong>₹{b.totalAmount}</strong>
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
