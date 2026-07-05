import axios from "./NetworkHelper.js"


export const login = async (email,password)=>{
    const res = await axios.post("/auth/login", {email, password});
    return res.data;
}

export const register = async (name, email, password, phone) => {
    const res = await axios.post("/auth/register", {name, email, password, phone});
    return res.data;
}
