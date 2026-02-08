import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/flowers";

export const getAllFlowers = () => {
  return axios.get(API_BASE_URL);
};

export const addFlower = (flower) => {
  return axios.post(API_BASE_URL, flower);
};

export const deleteFlower = (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};

export const updateFlower = (id, flower) => {
  return axios.put(`${API_BASE_URL}/${id}`, flower);
};