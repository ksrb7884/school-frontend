import axios from "axios";

const API = "http://localhost:5000/api/schools";

export const getSchools = () => axios.get(API);

export const createSchool = (formData) =>
  axios.post(API, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getSchoolById = (id) => axios.get(`${API}/${id}`);
