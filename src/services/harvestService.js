import axiosClientHarvest from "../api/axiosClientHarvest";

const harvestService = {
    getAll: async () => {
        const request = await axiosClientHarvest.get();
        return request.data;
    },

    getById : async (id) => {
        const request = await axiosClientHarvest.get(`/${id}`);
        return request.data;
    },

    create : async (harvest) => {
        const request = await axiosClientHarvest.post(`/create`, harvest);
        return request.data;
    },

    delete : async (id) => {
        const request = await axiosClientHarvest.delete(`/${id}`);
        return request.data;
    },

    searchByName : async (keyword) => {
        const request = await axiosClientHarvest.get(`/search`, {params : {keyword}});
        return request.data;
    }
}

export default harvestService;