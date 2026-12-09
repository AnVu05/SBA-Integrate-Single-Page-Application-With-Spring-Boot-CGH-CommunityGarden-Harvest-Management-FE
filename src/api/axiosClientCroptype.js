import axios from "axios";
const BASE_URL_CROP = import.meta.env.VITE_API_URL_CROPTYPE;
const axiosClientCropType = axios.create({
    baseURL: BASE_URL_CROP,
    headers: { "Content-Type": "application/json" },
    timeout: 5000,
})

export default axiosClientCropType;