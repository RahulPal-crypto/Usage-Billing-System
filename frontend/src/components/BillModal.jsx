export default function BillModal({ bill, onClose }) {
    if (!bill) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3>Invoice Generated</h3>
                <div className="invoice-row">
                    <span>User</span>
                    <strong>{bill.userName}</strong>
                </div>
                <div className="invoice-row">
                    <span>Resource</span>
                    <span>{bill.resourceName}</span>
                </div>
                <div className="invoice-row">
                    <span>Service</span>
                    <span>{bill.serviceName}</span>
                </div>
                <div className="invoice-row">
                    <span>Duration</span>
                    <span>
                        {bill.durationMinutes} min ({bill.billedHours} hr billed)
                    </span>
                </div>
                <div className="invoice-row">
                    <span>First Hour</span>
                    <span>₹{bill.firstHourCharge}</span>
                </div>
                <div className="invoice-row">
                    <span>Additional Hours ({bill.billedHours - 1} × ₹{bill.additionalHourRate})</span>
                    <span>₹{bill.additionalHoursCharge}</span>
                </div>
                <div className="invoice-total">
                    <span>Total Amount</span>
                    <span>₹{bill.totalAmount}</span>
                </div>
                <div className="modal-actions">
                    <button onClick={onClose}>Done</button>
                </div>
            </div>
        </div>
    );
}
