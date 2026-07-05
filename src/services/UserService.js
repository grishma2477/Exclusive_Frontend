import { Constant } from "../utils/Constant.js";
import axios from "./NetworkHelper.js"

export const getMyProfile = async () => {
    const accessToken = localStorage.getItem(Constant.ACCESS_TOKEN)
    const res = await axios.get("/user/me", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        }
    })
    return res.data;
}  


export const updateProfile = async (firstName, lastName, address) => {
     const accessToken = localStorage.getItem(Constant.ACCESS_TOKEN)
    const res = await axios.patch("/user/", {
    firstName,
    lastName,
    address
    }, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        }
    })
    return res.data;
}