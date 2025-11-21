import axiosClient from './axiosClient';

const UserAPI = {
	getAllData: () => {
		const url = '/users';
		return axiosClient.get(url);
	},

	getDetailData: (id) => {
		const url = `/users/${id}`;
		return axiosClient.get(url);
	},

	postLogin: (data) => {
    const url = '/admin/login'; 
    return axiosClient.post(url, data);
  },

  
  postLogout: () => {
    const url = '/admin/logout';  
    return axiosClient.post(url);
  },
};

export default UserAPI;
