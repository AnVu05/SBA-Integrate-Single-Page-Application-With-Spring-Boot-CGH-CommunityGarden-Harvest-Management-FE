function TableView ({showView, handleBack, harvest}) {
    return(
        <>
            <div style={{ "display": showView ? "block" : "none" }}>
                <h1>View Harvest Batch Details</h1>
                <table>
                <tbody>
                    <tr>
                    <td><strong>Bactch code:</strong></td>
                    <td>{harvest.code}</td>
                    <td><strong>Batch Name:</strong></td>
                    <td>{harvest.name}</td>
                    </tr>
                    <tr>
                    <td><strong>Crop Type:</strong></td>
                    <td>{harvest.cropType}</td>
                    <td><strong>Quantity (kg):</strong></td>
                    <td>{harvest.quantity}</td>
                    </tr>
                    <tr>
                    <td><strong>Harvest Date:</strong></td>
                    <td>{harvest.date}</td>
                    <td><strong>Status:</strong></td>
                    <td>{harvest.status}</td>
                    </tr>
                </tbody>
                </table>
                <button onClick={() => handleBack()}>Back</button>
            </div>
        </>
    )
}
export default TableView;