import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import {
    Box,
    Typography,
    Paper,
    Chip,
    Divider,
    Avatar,
    LinearProgress
} from "@mui/material";


const HCPProfile = () => {


    const { name } = useParams();


    const [data, setData] = useState(null);

    const [loading,setLoading] = useState(true);



    const fetchHistory = async()=>{


        try{


            const response = await axios.get(

                `http://localhost:8000/interaction/hcp/${encodeURIComponent(name)}`

            );


            setData(response.data);


        }

        catch(error){

            console.log(
                "HCP Profile Error:",
                error
            );

        }

        finally{

            setLoading(false);

        }


    };





    useEffect(()=>{


        fetchHistory();


    },[]);





    if(loading){


        return (

            <Box p={5}>

                <Typography variant="h5">

                    Loading HCP Profile...

                </Typography>

            </Box>

        )

    }





    if(!data){


        return (

            <Box p={5}>

                <Typography>

                    No HCP data found

                </Typography>

            </Box>

        )

    }







    return (


        <Box

        sx={{

            p:5,

            background:"#F4F7FA",

            minHeight:"100vh"

        }}

        >




            {/* HEADER */}



            <Paper

            sx={{

                p:4,

                borderRadius:4,

                background:

                "linear-gradient(135deg,#0F766E,#14B8A6)",

                color:"white",

                mb:4

            }}

            >



                <Box

                sx={{

                    display:"flex",

                    alignItems:"center",

                    gap:3

                }}

                >



                    <Avatar

                    sx={{

                        width:80,

                        height:80,

                        bgcolor:"white",

                        color:"#0F766E",

                        fontSize:35,

                        fontWeight:"bold"

                    }}

                    >

                        {data.hcp_name?.charAt(0)}

                    </Avatar>





                    <Box>


                        <Typography

                        variant="h4"

                        fontWeight="bold"

                        >

                            Dr. {data.hcp_name}

                        </Typography>



                        <Typography>

                            Healthcare Professional Relationship Profile

                        </Typography>


                    </Box>



                </Box>


            </Paper>









            {/* OVERVIEW */}



            <Box

            sx={{

                display:"grid",

                gridTemplateColumns:

                "repeat(auto-fit,minmax(250px,1fr))",

                gap:3,

                mb:5

            }}

            >





                <Paper

                sx={{

                    p:3,

                    borderRadius:3

                }}

                >


                    <Typography color="text.secondary">

                        Total Interactions

                    </Typography>



                    <Typography

                    variant="h3"

                    fontWeight="bold"

                    color="primary"

                    >

                        {data.total}

                    </Typography>


                </Paper>







                <Paper

                sx={{

                    p:3,

                    borderRadius:3

                }}

                >


                    <Typography color="text.secondary">

                        Engagement Level

                    </Typography>



                    <Typography

                    variant="h4"

                    fontWeight="bold"

                    color="green"

                    >

                        High

                    </Typography>


                    <LinearProgress

                    value={80}

                    variant="determinate"

                    sx={{mt:2}}

                    />



                </Paper>







                <Paper

                sx={{

                    p:3,

                    borderRadius:3

                }}

                >


                    <Typography color="text.secondary">

                        AI Memory Status

                    </Typography>



                    <Chip

                    label="Active"

                    color="success"

                    sx={{mt:2}}

                    />


                </Paper>





            </Box>









            {/* TIMELINE */}



            <Typography

            variant="h5"

            fontWeight="bold"

            mb={3}

            >

                🩺 Interaction Timeline

            </Typography>







            {

            data.history.map((item,index)=>(



                <Paper

                key={index}

                sx={{

                    p:4,

                    mb:3,

                    borderRadius:4,

                    boxShadow:3

                }}

                >





                    <Box

                    sx={{

                        display:"flex",

                        justifyContent:"space-between"

                    }}

                    >


                        <Box>


                            <Typography

                            variant="h6"

                            fontWeight="bold"

                            >

                                {item.interaction_type}

                            </Typography>



                            <Typography

                            color="text.secondary"

                            >

                                {item.company}

                            </Typography>


                        </Box>



                        <Chip

                        label="Completed"

                        color="success"

                        />


                    </Box>





                    <Typography

                    mt={2}

                    color="text.secondary"

                    >

                        {item.created_at}

                    </Typography>





                    <Divider

                    sx={{my:3}}

                    />







                    <Typography>

                        📝 <b>Discussion:</b>

                    </Typography>



                    <Typography

                    mt={1}

                    >

                        {item.notes}

                    </Typography>







                    {

                    item.ai_summary &&


                    <Box

                    sx={{

                        mt:3,

                        p:3,

                        borderRadius:3,

                        background:

                        "linear-gradient(135deg,#ede9fe,#faf5ff)"

                    }}

                    >



                        <Typography

                        fontWeight="bold"

                        color="purple"

                        >

                            🤖 AI Generated Insight

                        </Typography>



                        <Typography

                        mt={2}

                        sx={{

                            whiteSpace:"pre-line"

                        }}

                        >

                            {item.ai_summary}

                        </Typography>



                    </Box>


                    }





                </Paper>



            ))

            }






        </Box>


    );


};


export default HCPProfile;