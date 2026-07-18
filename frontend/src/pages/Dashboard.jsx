import React, { useEffect, useState } from "react";

import {
  Activity,
  Users,
  CalendarCheck,
  Brain,
  TrendingUp,
  Phone,
  BarChart3,
} from "lucide-react";


import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


import axios from "axios";



const COLORS = [
  "#14B8A6",
  "#3B82F6",
  "#8B5CF6",
  "#F59E0B",
  "#EF4444"
];



const Dashboard = () => {


  const [interactions,setInteractions] = useState([]);


  const [stats,setStats] = useState({

    total:0,
    today:0,
    followups:0,
    hcp:0

  });



  const [interactionChart,setInteractionChart] = useState([]);

  const [trendChart,setTrendChart] = useState([]);

  const [hcpChart,setHcpChart] = useState([]);



  const [loading,setLoading] = useState(true);





  const fetchDashboard = async()=>{


    try{


      const statsResponse = await axios.get(
        "http://127.0.0.1:8000/dashboard/stats"
      );


      const recentResponse = await axios.get(
        "http://127.0.0.1:8000/dashboard/recent-interactions"
      );



      const typeData = await axios.get(
        "http://127.0.0.1:8000/dashboard/interaction-types"
      );



      const trendData = await axios.get(
        "http://127.0.0.1:8000/dashboard/monthly-trend"
      );



      const hcpData = await axios.get(
        "http://127.0.0.1:8000/dashboard/top-hcps"
      );




      setStats({

        total:
        statsResponse.data.total_interactions || 0,


        today:
        statsResponse.data.today_interactions || 0,


        followups:
        statsResponse.data.pending_followups || 0,


        hcp:
        statsResponse.data.total_hcps || 0

      });





      setInteractions(
        recentResponse.data || []
      );





      setInteractionChart(

        typeData.data.labels.map(
          (item,index)=>({

            name:item,

            value:
            typeData.data.values[index]

          })

        )

      );





      setTrendChart(

        trendData.data.months.map(
          (item,index)=>({

            month:item,

            count:
            trendData.data.interactions[index]

          })

        )

      );





      setHcpChart(

        hcpData.data.hcp_names.map(
          (item,index)=>({

            name:item,

            visits:
            hcpData.data.visits[index]

          })

        )

      );



    }

    catch(error){

      console.log(
        "Dashboard API Error:",
        error
      );

    }


    finally{

      setLoading(false);

    }


  };





  useEffect(()=>{

    fetchDashboard();

  },[]);





  if(loading){

    return(

      <div className="
      flex
      justify-center
      items-center
      h-screen
      text-xl
      font-bold
      ">

        Loading AI CRM Dashboard...

      </div>

    )

  }



  return (

    <div className="
    p-8
    bg-gray-100
    min-h-screen
    ">



      {/* HEADER */}


      <div className="
      flex
      justify-between
      items-center
      mb-8
      ">



        <div>


          <h1 className="
          text-4xl
          font-bold
          text-gray-800
          ">

            AI First CRM Dashboard

          </h1>



          <p className="
          text-gray-500
          mt-2
          ">

            AI powered Healthcare Relationship Management

          </p>



          <div className="
          mt-3
          inline-flex
          px-4
          py-2
          rounded-full
          bg-teal-100
          text-teal-700
          font-semibold
          text-sm
          ">

            🧠 LangGraph AI Agent Connected

          </div>


        </div>




        <div className="
        bg-white
        shadow-lg
        px-5
        py-4
        rounded-2xl
        flex
        items-center
        gap-3
        ">


          <Brain
          className="text-purple-600"
          />


          <span className="font-bold">

            AI Assistant Active

          </span>


        </div>


      </div>





      {/* KPI CARDS */}


      <div className="
      grid
      grid-cols-1
      md:grid-cols-4
      gap-6
      ">





        <div className="
        bg-gradient-to-br
        from-white
        to-blue-50
        rounded-2xl
        shadow-lg
        p-6
        border
        ">


          <Activity
          className="text-blue-600 mb-4"
          />


          <p className="text-gray-500">

            Total Interactions

          </p>


          <h2 className="
          text-4xl
          font-bold
          mt-2
          ">

            {stats.total}

          </h2>


        </div>




        <div className="
        bg-gradient-to-br
        from-white
        to-green-50
        rounded-2xl
        shadow-lg
        p-6
        border
        ">


          <TrendingUp
          className="text-green-600 mb-4"
          />


          <p className="text-gray-500">

            Today's Activity

          </p>


          <h2 className="
          text-4xl
          font-bold
          mt-2
          ">

            {stats.today}

          </h2>


        </div>
                </div>





        <div className="
        bg-gradient-to-br
        from-white
        to-orange-50
        rounded-2xl
        shadow-lg
        p-6
        border
        ">


          <CalendarCheck
          className="text-orange-600 mb-4"
          />


          <p className="text-gray-500">

            Pending Follow Ups

          </p>


          <h2 className="
          text-4xl
          font-bold
          mt-2
          ">

            {stats.followups}

          </h2>


        </div>





        <div className="
        bg-gradient-to-br
        from-white
        to-purple-50
        rounded-2xl
        shadow-lg
        p-6
        border
        ">


          <Users
          className="text-purple-600 mb-4"
          />


          <p className="text-gray-500">

            Total HCP

          </p>


          <h2 className="
          text-4xl
          font-bold
          mt-2
          ">

            {stats.hcp}

          </h2>


        </div>


      

      {/* RECENT INTERACTIONS + AI INSIGHTS */}



      <div className="
      grid
      grid-cols-1
      lg:grid-cols-3
      gap-6
      mt-8
      ">



        {/* RECENT */}


        <div className="
        lg:col-span-2
        bg-white
        rounded-2xl
        shadow-lg
        p-6
        ">



          <div className="
          flex
          items-center
          gap-3
          mb-5
          ">


            <BarChart3
            className="text-blue-600"
            />


            <h2 className="
            text-xl
            font-bold
            ">

              Recent Interactions

            </h2>


          </div>





          {
            interactions.length===0 ?

            (

              <p className="text-gray-500">

                No recent interactions

              </p>

            )

            :

            interactions.map((item,index)=>(

<div
key={index}

className="
bg-white
rounded-2xl
p-5
mb-5
shadow-md
hover:shadow-xl
transition-all
duration-300
border
"
>


{/* CLICKABLE HCP CARD */}

<div
onClick={() =>
window.location.href =
`/hcp/${encodeURIComponent(item.hcp_name)}`
}

className="
group
flex
items-center
justify-between
gap-4
p-4
rounded-2xl
bg-gradient-to-r
from-emerald-500
via-teal-500
to-blue-600
cursor-pointer
shadow-lg
hover:scale-[1.03]
hover:shadow-2xl
transition-all
duration-300
text-white
"
>


<div
className="
flex
items-center
gap-4
"
>


<div
className="
w-14
h-14
rounded-full
bg-white
flex
items-center
justify-center
text-3xl
shadow-md
group-hover:rotate-12
transition-transform
duration-300
"
>
👨‍⚕️
</div>



<div>


<h3
className="
font-bold
text-xl
tracking-wide
"
>
{item.hcp_name || "Unknown Doctor"}
</h3>



<p
className="
text-sm
text-white/80
"
>
{item.company || "Healthcare Professional"}
</p>



<span
className="
inline-flex
mt-2
px-3
py-1
rounded-full
bg-white/20
text-xs
font-semibold
"
>
{item.interaction_type || "Interaction"}
</span>



</div>


</div>





<button

className="
bg-white
text-teal-600
px-4
py-2
rounded-full
font-bold
text-sm
shadow-md
opacity-0
group-hover:opacity-100
transition-all
duration-300
"

>

View Profile →

</button>



</div>





{/* NOTES */}


<p
className="
mt-5
text-gray-700
leading-relaxed
"
>

{item.notes}

</p>





{/* AI SUMMARY */}


{
item.ai_summary &&

<div
className="
mt-4
bg-purple-50
p-4
rounded-xl
border-l-4
border-purple-500
"
>


<p
className="
text-sm
text-purple-800
"
>

{item.ai_summary}

</p>


</div>

}



</div>


))

          }


        </div>






        {/* AI INSIGHTS */}



        <div className="
        bg-white
        rounded-2xl
        shadow-lg
        p-6
        ">



          <div className="
          flex
          items-center
          gap-3
          mb-5
          ">


            <Brain
            className="text-purple-600"
            />


            <h2 className="
            text-xl
            font-bold
            ">

              AI Insights

            </h2>


          </div>






          <div className="space-y-5">





            <div className="
            bg-gradient-to-r
            from-purple-100
            to-purple-50
            rounded-xl
            p-5
            border-l-4
            border-purple-500
            ">


              <h3 className="
              font-bold
              text-purple-700
              ">

                AI Summary

              </h3>


              <p className="
              text-sm
              mt-2
              text-gray-700
              ">


                AI analyzes HCP interactions and generates actionable insights for medical representatives.


              </p>


            </div>






            <div className="
            bg-gradient-to-r
            from-blue-100
            to-blue-50
            rounded-xl
            p-5
            border-l-4
            border-blue-500
            ">


              <h3 className="
              font-bold
              text-blue-700
              ">

                Smart Recommendations

              </h3>


              <p className="
              text-sm
              mt-2
              text-gray-700
              ">


                Follow up with high priority HCPs and maintain regular engagement.


              </p>


            </div>






            <div className="
            bg-gradient-to-r
            from-green-100
            to-green-50
            rounded-xl
            p-5
            border-l-4
            border-green-500
            ">


              <h3 className="
              font-bold
              text-green-700
              ">

                Next Actions

              </h3>


              <p className="
              text-sm
              mt-2
              text-gray-700
              ">


                AI suggests meetings, reminders and product recommendations.


              </p>


            </div>


          </div>


        </div>



      </div>
            {/* CHART SECTION */}


      <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      gap-6
      mt-8
      ">




        {/* Interaction Types */}


        <div className="
        bg-white
        rounded-2xl
        shadow-lg
        p-6
        ">


          <h2 className="
          text-xl
          font-bold
          mb-5
          ">

            Interaction Types

          </h2>




          <ResponsiveContainer
          width="100%"
          height={300}
          >

            <BarChart
            data={interactionChart}
            >

              <XAxis
              dataKey="name"
              />

              <YAxis />

              <Tooltip />


              <Bar
              dataKey="value"
              radius={[8,8,0,0]}
              fill="#14B8A6"
              />

            </BarChart>


          </ResponsiveContainer>



        </div>







        {/* Monthly Trend */}


        <div className="
        bg-white
        rounded-2xl
        shadow-lg
        p-6
        ">


          <h2 className="
          text-xl
          font-bold
          mb-5
          ">

            Monthly Trend

          </h2>




          <ResponsiveContainer
          width="100%"
          height={300}
          >


            <LineChart
            data={trendChart}
            >


              <XAxis
              dataKey="month"
              />


              <YAxis />


              <Tooltip />



              <Line

              type="monotone"

              dataKey="count"

              stroke="#3B82F6"

              strokeWidth={3}

              />


            </LineChart>


          </ResponsiveContainer>



        </div>





      </div>







      {/* TOP HCP CHART */}



      <div className="
      bg-white
      rounded-2xl
      shadow-lg
      p-6
      mt-8
      ">



        <h2 className="
        text-xl
        font-bold
        mb-5
        ">


          Top HCP Engagement


        </h2>





        <ResponsiveContainer
        width="100%"
        height={320}
        >


          <BarChart
          data={hcpChart}
          >


            <XAxis
            dataKey="name"
            />


            <YAxis />


            <Tooltip />



            <Bar

            dataKey="visits"

            radius={[8,8,0,0]}

            >

              {
                hcpChart.map(
                  (entry,index)=>(

                    <Cell
                    key={index}
                    fill={
                      COLORS[index % COLORS.length]
                    }
                    />

                  )
                )
              }


            </Bar>



          </BarChart>


        </ResponsiveContainer>



      </div>









      {/* SYSTEM STATUS */}




      <div className="
      bg-white
      rounded-2xl
      shadow-lg
      p-6
      mt-8
      ">



        <div className="
        flex
        items-center
        gap-3
        mb-5
        ">


          <BarChart3
          className="text-indigo-600"
          />


          <h2 className="
          text-xl
          font-bold
          ">


            CRM Analytics Status


          </h2>



        </div>






        <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-5
        ">



          <div className="
          bg-gradient-to-br
          from-green-50
          to-white
          border
          rounded-xl
          p-5
          ">


            <p className="text-gray-500">

              Engagement Level

            </p>


            <h3 className="
            text-3xl
            font-bold
            text-green-600
            mt-2
            ">

              High

            </h3>


          </div>







          <div className="
          bg-gradient-to-br
          from-purple-50
          to-white
          border
          rounded-xl
          p-5
          ">


            <p className="text-gray-500">

              AI Generated Summaries

            </p>


            <h3 className="
            text-3xl
            font-bold
            text-purple-600
            mt-2
            ">

              Active

            </h3>


          </div>








          <div className="
          bg-gradient-to-br
          from-blue-50
          to-white
          border
          rounded-xl
          p-5
          ">


            <p className="text-gray-500">

              CRM Status

            </p>


            <h3 className="
            text-3xl
            font-bold
            text-blue-600
            mt-2
            ">

              Connected

            </h3>


          </div>




        </div>



      </div>






    </div>

  );


};



export default Dashboard;
      