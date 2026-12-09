import { useState, useEffect } from "react"
const BASE_URL = import.meta.env.VITE_API_URL_HARVEST;
const BASE_URL_CROP = import.meta.env.VITE_API_URL_CROPTYPE;
import TableContent from "./components/TableContent";
import ModelDelete from "./components/ModelDelete";
import TableView from "./components/TableView";
import TableAdd from "./components/TableAdd";
function App() {
  const [nullList, setNullList] = useState(false);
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
      <TableContent showTable={showTable} handleShowAdd={handleShowAdd} handelShowView={handelShowView} confrimDelete={confrimDelete} handleGetKeyword={handleGetKeyword} error={error} message={message} harvests={harvests} nullList={nullList} />

      <ModelDelete showConfrimDelete={showConfrimDelete} handleDelete={handleDelete} closeConfrimDelete={closeConfrimDelete} id={harvest.id} name={harvest.name} />

      <TableView showView={showView} handleBack={handleBack} harvest={harvest} />

      <TableAdd showAdd={showAdd} error={error} handleAdd={handleAdd} brErrors={brErrors} listCropType={listCropType} handleCloseAdd={handleCloseAdd} />
    </>

  )
}

export default App
