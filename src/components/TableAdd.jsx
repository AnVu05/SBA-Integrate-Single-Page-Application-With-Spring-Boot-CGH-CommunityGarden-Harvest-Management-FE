function TableAdd ({showAdd, error, message, handleAdd, brErrors, listCropType, handleCloseAdd}) {
    return<>
        <div style={{ "display": showAdd ? "block" : "none" }}>
            <h1>Add New Harvest Batch</h1>
            <p style={{ "color": error ? "red" : "green" }}>{message}</p>
            <form onSubmit={(e) => handleAdd(e)}>
            <table>
                <tbody>
                <tr>
                    <td>
                    <label htmlFor="code">Batch Code: </label><br />
                    <input type="text" id="code" name="code" /><br />
                    {brErrors.code !== "" && <p style={{ "color": "red", "display": "inline" }}>{brErrors.code}</p>}
                    </td>
                    <td>

                    <label htmlFor="name">Batch Name: </label><br />
                    <input type="text" id="name" name="name" /><br />
                    {brErrors.name !== "" && <p style={{ "color": "red", "display": "inline" }}>{brErrors.name}</p>}
                    </td>
                </tr>
                <tr>
                    <td>
                    <label htmlFor="type">Crop Type: </label><br />
                    <select name="cropType" id="type">
                        {listCropType.map((croptype) => {
                        return (
                            <>
                            <option key={croptype.id} value={croptype.id}>{croptype.name}</option>
                            </>
                        )
                        })}
                    </select>
                    </td>
                    <td>
                    <label htmlFor="quantity">Quantity (kg): </label><br />
                    <input type="number" id="quantity" name="quantity" step={0.1} /><br />
                    {brErrors.quantity !== "" && <p style={{ "color": "red", "display": "inline" }}>{brErrors.quantity}</p>}
                    </td>
                </tr>
                <tr>
                    <td>
                    <label htmlFor="date">Harvest Date: </label><br />
                    <input type="text" id="date" name="date" /><br />
                    {brErrors.date !== "" && <p style={{ "color": "red", "display": "inline" }}>{brErrors.date}</p>}
                    </td>
                    <td>
                    <label htmlFor="status">Status: </label><br />
                    <select name="status" id="status">
                        <option value="DR">Draft</option>
                        <option value="PL">Planned</option>
                        <option value="CF">Confrimed</option>
                    </select>
                    </td>
                </tr>
                </tbody>
            </table>
            <button type="submit">Save</button>
            <button type="button" onClick={() => handleCloseAdd()}>Back</button>
            </form>
      </div>
    </>
}

export default TableAdd;