import axios from "axios";
const baseUrl = "http://localhost:3001/persons";

const getAll = () => axios.get(baseUrl);

const create = (newObject) => {
  return axios.post(baseUrl, newObject);
};

const deletePerson=(props)=>{
    return axios.delete(`${baseUrl}/${props}`)
}

export default { getAll, create,deletePerson };
