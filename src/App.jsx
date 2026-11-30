import { useState, useEffect } from "react"
const BASE_URL = import.meta.env.VITE_API_URL_HARVEST;
const BASE_URL_CROP = import.meta.env.VITE_API_URL_CROPTYPE;
function App() {
  const [harvests, setHarvests] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [showConfrimDelete, setShowConfrimDelete] = useState(false);
  const [harvest, setHarvest] = useState(
    {
      "id": null,
      "code": "",
      "name": "",
      "cropType": "",
      "quantity": 0,
      "date": "",
      "status": ""
    }
  );
  const [showView, setShowView] = useState(false);
  const [showTable, setShowTable] = useState(true);
  const [nullList, setNullList] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [listCropType, setListCropType] = useState([]);
  const [brErrors, setBrErrors] = useState({
    "code": "",
    "name": "",
    "cropType": "",
    "quantity": "",
    "date": "",
  });
  useEffect(() => {
    //lấy danh sách harvest 
    const callAPI = async () => {
      try {
        const res = await fetch(BASE_URL);
        if (res.ok) {
          const harvests = await res.json();
          if (harvests.data === null) {
            setNullList(true);
            setHarvests([]);
          } else {
            setHarvests(harvests.data);
            setNullList(false);
          }

        }
      } catch (error) {
        console.log("Không thể tải dữ liệu lên");
      }
    }
    callAPI();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/${id}`, { "method": "delete" });
      if (res.ok) {
        const message = await res.json();
        setMessage(message.message);
        setHarvests(harvests.filter((harvest) => { return harvest.id !== id }));
        setShowConfrimDelete(false);
        setHarvest({});
      }
    } catch (error) {
      setError(true);
      setMessage("Delete fail!!!!");
      console.log("Không thể gọi API!!!!");
    }
  }

  const confrimDelete = ({ id, name }) => {
    setShowConfrimDelete(true);
    setHarvest({ "id": id, "name": name });
  }

  const closeConfrimDelete = () => {
    setShowConfrimDelete(false);
    setHarvest({ "id": "", "name": "" });
  }

  const handelShowView = (id) => {
    setShowView(true);
    setShowTable(false);
    handleView(id);
  }

  const handleView = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/${id}`);
      if (res.ok) {
        const harvest = await res.json();
        setHarvest(harvest.data);
      }
    } catch (error) {
      setError(true);
      setMessage(error);
      console.log("Không thể gọi API!!!!");
    }
  }
  const handleBack = () => {
    setShowView(false);
    setShowTable(true);
  }

  const handleGetKeyword = (keyword) => {
    handleSearch(keyword);
  }

  const handleSearch = async (keyword) => {
    try {
      const res = await fetch(`${BASE_URL}/search?keyword=${keyword}`);
      if (res.ok) {
        const harvests = await res.json();
        if (harvests.data === null) {
          setNullList(true);
          setHarvests([]);
        } else {
          setHarvests(harvests.data);
          setNullList(false);
        }
      }
    } catch (error) {
      setError(true);
      setMessage(error);
      console.log("Không thể gọi API!!!!");
    }
  }

  const handleShowAdd = async () => {
    setShowTable(false);
    // lấy croptype
    try {
      const res = await fetch(BASE_URL_CROP);
      if (res.ok) {
        const cropTypes = await res.json();
        setListCropType(cropTypes.data);
      }
    } catch (error) {
      console.log("Không thể tải dữ liệu lên");
    }
    setShowAdd(true);
  }

  const handleCloseAdd = () => {
    setShowTable(true);
    setShowAdd(false);
    setError(false);
    setMessage("");
  }

  const handleAdd = async (e) => {
    e.preventDefault();
    // lấy dữ liệu từ from để tạo object
    const request = new FormData(e.target)
    //lấy dữ liệu thô
    const raw = Object.fromEntries(request.entries());
    //tạo dto
    const payload = {
      ...raw,
      quantity: parseFloat(raw.quantity),
      cropType: parseInt(raw.cropType),
    }
    try {
      const res = await fetch(`${BASE_URL}/create`, { "method": "post", "headers": { "Content-Type": "application/json" }, "body": JSON.stringify(/** đưa payload vào đây */payload) });
      const newHarvest = await res.json();
      if (!res.ok) {
        const errors = newHarvest.data || {};
        setBrErrors({
          code: errors.code ?? "",
          name: errors.name ?? "",
          cropType: errors.cropType ?? "",
          quantity: errors.quantity ?? "",
          date: errors.date ?? "",
        });
        return;
      }
      setHarvests([newHarvest.data, ...harvests]);
      setMessage(newHarvest.message);
      setError(false);
      setBrErrors({
          code: "",
          name: "",
          cropType: "",
          quantity: "",
          date: "",
        });
    } catch (error) {
      console.log("không thể gọi api");
    }
  }
  return (
    <>
      <div style={{ "zIndex": 0, "position": "absolute", "display": showTable ? "block" : "none" }}>
        <h1>Commuity Garden Harvest Management</h1>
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

      <div style={{ "display": showConfrimDelete ? "block" : "none", "zIndex": 1, "backgroundColor": "gray", "width": 500, "position": "relative", "top": 200, "left": 700 }}>
        <h3>Confrimation</h3>
        <p>Are you sure, you want to delete "{harvest.name}"?</p>
        <button onClick={() => handleDelete(harvest.id)} style={{ "color": "blue" }}>Yes</button>
        <button onClick={() => closeConfrimDelete()}>No</button>
      </div>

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

  )
}

export default App
