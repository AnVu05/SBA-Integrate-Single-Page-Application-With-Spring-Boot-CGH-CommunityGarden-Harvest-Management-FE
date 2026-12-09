import Header from "./Header";
function TableContent ({showTable, handleShowAdd, handelShowView, confrimDelete, handleGetKeyword, error, message, harvests, nullList}){
    return(
        <>
            <div style={{ "zIndex": 0, "position": "absolute", "display": showTable ? "block" : "none" }}>
                <Header></Header>
                <div style={{
                "display": "inline"
                }}>
                <label htmlFor="search">Bactch Name: </label>
                <input type="text" id="search" onChange={(even) => handleGetKeyword(even.target.value)} />
                </div>
                <button style={{
                "margin": "0 0 0 353px"
                }} onClick={() => handleShowAdd()}>Add New</button>
                <p style={{ "color": error ? "red" : "green" }}>{message}</p>
                <div>
                <table border={1}>
                    <thead>
                    <tr>
                        <td>Code</td>
                        <td>Batch Name</td>
                        <td>Crop Type</td>
                        <td>Quantity (Kg)</td>
                        <td>Harvest Date</td>
                        <td>Status</td>
                        <td>Action</td>
                    </tr>
                    </thead>
                    <tbody>
                    {nullList && (
                        <tr>
                        <td colSpan={7} style={{ "textAlign": "center" }}>No records founds</td>
                        </tr>)}
                    {harvests.map((harvest) => {
                        return (
                        <>
                            <tr>
                            <td>{harvest.code}</td>
                            <td>{harvest.name}</td>
                            <td>{harvest.cropType}</td>
                            <td>{harvest.quantity}</td>
                            <td>{harvest.date}</td>
                            <td>{harvest.status}</td>
                            <td>
                                <p style={{
                                "color": "blue",
                                "textDecoration": "Action",
                                "cursor": "pointer",
                                "display": "inline"
                                }} onClick={() => handelShowView(harvest.id)}>View</p>
                                |
                                <p style={{
                                "color": "blue",
                                "textDecoration": "Action",
                                "cursor": "pointer",
                                "display": "inline"
                                }} onClick={() => confrimDelete({ "id": harvest.id, "name": harvest.name })}>Delete</p></td>
                            </tr>
                        </>
                        )
                    })}
                    </tbody>
                </table>
                </div>
            </div>
        </>
    )
}

export default TableContent;