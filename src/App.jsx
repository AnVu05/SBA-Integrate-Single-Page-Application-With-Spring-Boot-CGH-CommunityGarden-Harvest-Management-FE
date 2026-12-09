import { useState, useEffect } from "react"
import TableContent from "./components/TableContent";
import ModelDelete from "./components/ModelDelete";
import TableView from "./components/TableView";
import TableAdd from "./components/TableAdd";
import harvestService from "./services/harvestService";
import cropTypeService from "./services/cropTypeService";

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
        const res = await harvestService.getAll();
        const harvests = res.data;
        if (harvests === null) {
          setNullList(true);
          setHarvests([]);
        } else {
          setHarvests(harvests);
          setNullList(false);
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
      const res = await harvestService.searchByName(keyword);
      const harvests = res.data;
      if (harvests === null) {
        setNullList(true);
        setHarvests([]);
      } else {
        setHarvests(harvests);
        setNullList(false);
      }
    } catch (error) {
      console.log("Không thể gọi API!!!!");
    }
  }

  const handleDelete = async (id) => {
    try {
      const res = await harvestService.delete(id);
      const message = res.message;
      setMessage(message);
      setHarvests(harvests.filter((harvest) => { return harvest.id !== id }));
      setShowConfrimDelete(false);
      setHarvest({});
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
      const res = await harvestService.getById(id);
      const harvest = res.data;
      setHarvest(harvest);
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
      const res = await cropTypeService.getAll();
      const cropTypes = res.data;
      setListCropType(cropTypes);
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
      const res = await harvestService.create(payload);
      const newHarvest = res.data;
      setHarvests([newHarvest, ...harvests]);
      setMessage(res.message);
      setError(false);
      setBrErrors({
        code: "",
        name: "",
        cropType: "",
        quantity: "",
        date: "",
      });
    } catch (errors) {
      const fieldErrors = errors.response.data.data;
      setBrErrors({
        code: fieldErrors.code ?? "",
        name: fieldErrors.name ?? "",
        cropType: fieldErrors.cropType ?? "",
        quantity: fieldErrors.quantity ?? "",
        date: fieldErrors.date ?? "",
      });
    }
  }
  return (
    <>
      <TableContent showTable={showTable} handleShowAdd={handleShowAdd} handelShowView={handelShowView} confrimDelete={confrimDelete} handleGetKeyword={handleGetKeyword} error={error} message={message} harvests={harvests} nullList={nullList} />

      <ModelDelete showConfrimDelete={showConfrimDelete} handleDelete={handleDelete} closeConfrimDelete={closeConfrimDelete} id={harvest.id} name={harvest.name} />

      <TableView showView={showView} handleBack={handleBack} harvest={harvest} />

      <TableAdd showAdd={showAdd} error={error} handleAdd={handleAdd} brErrors={brErrors} listCropType={listCropType} handleCloseAdd={handleCloseAdd} message={message}/>
    </>

  )
}

export default App
