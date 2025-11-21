import axiosClient from './axiosClient';

const HistoryAPI = {
	getHistoryAPI: (query) => {
		const url = `/histories${query}`;
		return axiosClient.get(url);
	},

	getOrderDetail: (id) => {
    const url = `/admin/orders/${id}`;
    return axiosClient.get(url);
  },

	 getAllOrders: () => {
    const url = '/admin/orders';
    return axiosClient.get(url);
  },
};

export default HistoryAPI;
