import React, { useState } from "react";
import axios from "axios";

import {
    Box,
    TextField,
    Button,
    Typography,
    Paper
} from "@mui/material";


const AIAssistant = () => {


    const [message, setMessage] = useState("");

    const [response, setResponse] = useState("");

    const [loading, setLoading] = useState(false);



    const askAI = async () => {


        if(!message.trim()){

            alert("Enter your question");

            return;

        }



        try {


            setLoading(true);



            const res = await axios.post(

                "http://localhost:8000/ai/chat",

                {

                    message: message

                }

            );



            setResponse(

                res.data.reply

            );


            setMessage("");



        }

        catch(error){


            console.log(error);


            alert(

                "AI connection failed"

            );


        }

        finally{


            setLoading(false);


        }


    };




    return (

        <Box

            sx={{

                p:4,

                background:"#f5f7fb",

                minHeight:"100vh"

            }}

        >


            <Typography

                variant="h4"

                fontWeight="bold"

                mb={3}

            >

                AI CRM Assistant 🤖

            </Typography>





            <Paper

                sx={{

                    p:4,

                    maxWidth:800

                }}

            >


                <TextField

                    fullWidth

                    multiline

                    rows={5}

                    label="Ask AI about HCPs, follow-ups, recommendations..."

                    value={message}

                    onChange={(e)=>

                        setMessage(e.target.value)

                    }

                />



                <Button

                    variant="contained"

                    sx={{mt:3}}

                    onClick={askAI}

                    disabled={loading}

                >

                    {

                    loading ?

                    "Thinking..." :

                    "Ask AI"

                    }


                </Button>





                {

                response &&

                <Paper

                    sx={{

                        mt:4,

                        p:3,

                        background:"#fafafa"

                    }}

                >


                    <Typography

                        variant="h6"

                        fontWeight="bold"

                    >

                        AI Response

                    </Typography>




                    <Typography

                        sx={{

                            mt:2,

                            whiteSpace:"pre-line"

                        }}

                    >

                        {response}

                    </Typography>


                </Paper>

                }



            </Paper>



        </Box>

    );

};


export default AIAssistant;