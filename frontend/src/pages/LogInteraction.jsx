import React, { useState } from "react";
import axios from "axios";

import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    MenuItem,
    Chip,
    Divider,
} from "@mui/material";

import {
    Save,
    Psychology,
    AutoAwesome,
} from "@mui/icons-material";


const LogInteraction = () => {


    const [formData, setFormData] = useState({

        hcp_name:"",
        company:"",
        interaction_type:"",
        notes:"",

    });


    const [aiResponse,setAiResponse] = useState("");

    const [loading,setLoading] = useState(false);



    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    };





    const handleSave=async()=>{


        try{


            setLoading(true);


            const response = await axios.post(

                "http://localhost:8000/interaction/log",

                formData

            );



            setAiResponse(

                response.data.ai_summary

            );



            setFormData({

                hcp_name:"",
                company:"",
                interaction_type:"",
                notes:"",

            });


        }

        catch(error){

            console.log(
                "Save Error",
                error
            );

            alert(
                "Unable to save interaction"
            );

        }

        finally{

            setLoading(false);

        }


    };







    const handleAIChat=async()=>{


        try{


            setLoading(true);


            const response = await axios.post(

                "http://localhost:8000/ai/chat",

                {

                    message:formData.notes

                }

            );


            setAiResponse(

                response.data.reply

            );


        }

        catch(error){

            console.log(error);

            alert(
                "AI unavailable"
            );

        }

        finally{

            setLoading(false);

        }


    };







return (


<Box

sx={{

p:5,

background:"#f4f7fb",

minHeight:"100vh"

}}

>


<Typography

variant="h4"

fontWeight="bold"

mb={1}

>

🩺 Log HCP Interaction

</Typography>



<Typography

color="text.secondary"

mb={4}

>

Capture doctor meetings and generate AI-powered insights

</Typography>





<Paper

sx={{

p:4,

borderRadius:4,

boxShadow:5

}}

>



<Box

sx={{

display:"grid",

gridTemplateColumns:{
xs:"1fr",
md:"1fr 1fr"
},

gap:3

}}

>


<TextField

label="Healthcare Professional Name"

name="hcp_name"

value={formData.hcp_name}

onChange={handleChange}

/>




<TextField

label="Hospital / Organization"

name="company"

value={formData.company}

onChange={handleChange}

/>


</Box>





<TextField

select

fullWidth

label="Interaction Type"

name="interaction_type"

value={formData.interaction_type}

onChange={handleChange}

sx={{mt:3}}

>


<MenuItem value="Meeting">

Meeting

</MenuItem>


<MenuItem value="Call">

Call

</MenuItem>


<MenuItem value="Follow-up">

Follow-up

</MenuItem>


<MenuItem value="Email">

Email

</MenuItem>


</TextField>







<TextField

fullWidth

multiline

rows={6}

label="Discussion Notes"

name="notes"

value={formData.notes}

onChange={handleChange}

sx={{mt:3}}

placeholder="Example: Discussed diabetes medicine, doctor feedback, product interest..."

/>







<Box

sx={{

display:"flex",

gap:2,

mt:4

}}

>


<Button

variant="contained"

startIcon={<Save/>}

onClick={handleSave}

disabled={loading}

sx={{

background:"#0F766E",

px:4

}}

>


{

loading?

"Saving..."

:

"Save Interaction"

}


</Button>





<Button

variant="outlined"

startIcon={<Psychology/>}

onClick={handleAIChat}

disabled={loading}

>


Ask AI


</Button>



</Box>







</Paper>







{

aiResponse &&


<Paper

sx={{

mt:4,

p:4,

borderRadius:4,

background:
"linear-gradient(135deg,#ede9fe,#ffffff)"

}}

>


<Box

sx={{

display:"flex",

alignItems:"center",

gap:2

}}

>


<AutoAwesome

color="secondary"

/>


<Typography

variant="h5"

fontWeight="bold"

>

AI Generated Insights

</Typography>


</Box>



<Divider sx={{my:2}}/>





<Chip

label="AI Summary"

color="secondary"

sx={{mb:2}}

/>




<Typography

sx={{

whiteSpace:"pre-line",

lineHeight:1.8

}}

>


{aiResponse}


</Typography>




</Paper>


}





</Box>


);


};


export default LogInteraction;