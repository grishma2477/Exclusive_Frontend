import axios from "./NetworkHelper.js";

export const sendMessage = async (name, email, phone, message) => {
    const res = await axios.post("/contact", {name, email, phone, message});
    return res.data;
}
