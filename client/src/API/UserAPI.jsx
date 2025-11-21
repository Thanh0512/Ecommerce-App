import axiosClient from './axiosClient';

const UserAPI = {
	getAllData: () => {
		const url = '/users';
		return axiosClient.get(url);
	},

	getDetailData: (id) => {
		const url = `/auth/${id}`;
  return axiosClient.get(url);
	},

	 postSignUp: (data) => {
    const url = "/auth/register";
    return axiosClient.post(url, data);
  },
	postLogin: (data) => {
    const url = "/auth/login";
    return axiosClient.post(url, data);
  },
	postLogout: () => {
    const url = "/auth/logout";
    return axiosClient.post(url);
  },
};

export default UserAPI;
