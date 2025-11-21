import axiosClient from './axiosClient';

const CartAPI = {
  
  getCarts: (params) => {
    const url = `/carts`;
    return axiosClient.get(url, { params });
  },

 
  postAddToCart: (data) => {
    const url = `/carts/add`;
    return axiosClient.post(url, data);
  },

 
  putToCart: (data) => {
    const url = `/carts/update`;
    return axiosClient.put(url, data);
  },

  
  deleteToCart: (data) => {
    const url = `/carts/delete`;
    return axiosClient.delete(url, { data });
  },
  clearCart: (data) => {
    const url = `/carts/clear`;
    return axiosClient.post(url, data);
  },
};

export default CartAPI;
