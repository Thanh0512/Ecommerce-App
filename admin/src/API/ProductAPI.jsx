import axiosClient from './axiosClient';

const ProductAPI = {
  getAPI: () => {
    const url = '/products';
    return axiosClient.get(url);
  },

  getCategory: (query) => {
    const url = `/products/category/${query}`;
    return axiosClient.get(url);
  },

  getDetail: (id) => {
    const url = `/products/${id}`;
    return axiosClient.get(url);
  },

  getPagination: (query) => {
    const url = `/products/pagination${query}`;
    return axiosClient.get(url);
  },

  getTopTrending: () => {
    const url = '/products/toptrending';
    return axiosClient.get(url);
  },
	getSearch: (query) => {
  const url = `/products/search?search=${query}`;
  return axiosClient.get(url);
},
};

export default ProductAPI;
