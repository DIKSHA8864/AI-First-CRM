import axios from "axios";



const api = axios.create({

    baseURL: "http://127.0.0.1:8000",

    headers: {

        "Content-Type": "application/json",

        "Accept": "application/json"

    }

});




// Add JWT token automatically

api.interceptors.request.use(

    (config)=>{


        const token = localStorage.getItem(
            "token"
        );



        if(token){


            config.headers.Authorization =
            `Bearer ${token}`;


        }



        return config;


    },


    (error)=>{


        return Promise.reject(error);


    }

);







// Handle authentication errors globally

api.interceptors.response.use(


    (response)=>{


        return response;


    },


    (error)=>{


        if(error.response){


            if(error.response.status === 401){


                console.log(
                    "JWT expired or unauthorized"
                );


                localStorage.removeItem(
                    "token"
                );


                localStorage.removeItem(
                    "role"
                );


                localStorage.removeItem(
                    "user"
                );


                window.location.href =
                "/login";


            }


        }



        return Promise.reject(error);


    }

);





export default api;