function ModelDelete ({showConfrimDelete, handleDelete, closeConfrimDelete, name, id}) {
    return(
        <>
            <div style={{ "display": showConfrimDelete ? "block" : "none", "zIndex": 1, "backgroundColor": "gray", "width": 500, "position": "relative", "top": 200, "left": 700 }}>
                <h3>Confrimation</h3>
                <p>Are you sure, you want to delete "{name}"?</p>
                <button onClick={() => handleDelete(id)} style={{ "color": "blue" }}>Yes</button>
                <button onClick={() => closeConfrimDelete()}>No</button>
            </div>
        </>
    )
}

export default ModelDelete;