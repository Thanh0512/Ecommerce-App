import axiosClient from './axiosClient';

const HistoryAPI = {
  
  getHistoryAPI: (query) => {
    const url = `/orders${query}`; 
    return axiosClient.get(url);
  },

  
  getDetail: (id) => {
    const url = `/orders/${id}`;     
    return axiosClient.get(url);
  },
};

export default HistoryAPI;