import axiosClientCropType from "../api/axiosClientCroptype";

const cropTypeService = {
    getAll: async () => {
        const request = await axiosClientCropType.get();
        return request.data;
    },

    create: async (cropType) => {
        const request = await axiosClientCropType.post(`/create`, cropType);
        return request.data;
    }
}

export default cropTypeService;