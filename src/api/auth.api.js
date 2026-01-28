import axios from "./axios";

export const loginApi = (payload) => {
    return axios.post("/login", payload);
}
