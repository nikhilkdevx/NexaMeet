import {io} from "socket.io-client";
const socket = io(process.env.BACKEND_URL,{
    auth : {
        token : localStorage.getItem("token")
    }
});
export default socket;