import axiosClient from './axiosClient';

const CheckoutAPI = {
	postEmail: (query) => {
		const url = `/email${query}`;
		return axiosClient.post(url);
	},
	createOrder: (orderData) => {
    const url = `/orders`;
    return axiosClient.post(url, orderData);
  }
};

export default CheckoutAPI;
