import React from "react";
import Card from "./Card";

import { FaShoppingCart, FaBox, FaUsers, FaCog } from "react-icons/fa";
import { dataLine, dataBar } from '../assets/chartData'
import {Line, Bar} from 'react-chartjs-2'
import {Chart as ChartJS, LineElement, BarElement, CategoryScale, LinearScale, PointElement} from 'chart.js'
ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement)
const Dashboard = () => {
  return (
    <div className="p-4 w-full ">
      <h1>Dashboard </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 bg-red-300 ">
        <Card icon={<FaShoppingCart />} title="orders" value="140" />
        <Card icon={<FaBox />} title="Products" value="120" />
        <Card icon={<FaUsers />} title="Users" value="30" />
        <Card icon={<FaCog />} title="Settings" value="11" />
      </div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-2 m-5">
  
   <div className="bg-white">

        <Line data={dataLine} />
      </div>
       <div className="bg-white">

        <Bar data={dataBar} />
      </div> </div>
     
    </div>
  );
};

export default Dashboard;
