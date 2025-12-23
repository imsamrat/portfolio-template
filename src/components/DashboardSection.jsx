import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { getSalesData, getCustomerData, getForecastData } from '../data/mockData';
import { FaFilter, FaInfoCircle } from 'react-icons/fa';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DashboardSection = () => {
    const [region, setRegion] = useState('All Regions');
    
    // Get data based on filter
    const salesData = getSalesData(region);
    const customerData = getCustomerData();
    const forecastData = getForecastData();

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { usePointStyle: true, boxWidth: 8 }
            },
        },
        scales: {
             y: {
                 grid: { borderDash: [5, 5], color: '#f1f5f9' },
                 ticks: { font: { size: 11 } }
             },
             x: {
                 grid: { display: false },
                 ticks: { font: { size: 11 } }
             }
        },
        elements: {
            point: { radius: 3, hoverRadius: 6 }
        }
    };

    return (
        <section id="dashboards" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Interactive <span className="highlight-text">Analytics</span></h2>
                    <p>Explore simulated business performance metrics. Select a region to update the data.</p>
                </div>

                {/* Dashboard Controls */}
                <div style={{ 
                    marginBottom: '2rem', 
                    padding: '1.5rem', 
                    background: 'var(--bg)', 
                    borderRadius: 'var(--radius)', 
                    display: 'flex', 
                    flexWrap: 'wrap',
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <div className="flex items-center gap-4">
                        <FaFilter className="text-accent" />
                        <span className="font-bold">Filter By Region:</span>
                        <select 
                            value={region} 
                            onChange={(e) => setRegion(e.target.value)}
                            style={{ 
                                padding: '0.5rem 1rem', 
                                border: '1px solid var(--border)', 
                                borderRadius: '0.25rem',
                                outline: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            <option value="All Regions">All Regions</option>
                            <option value="Region A">North America</option>
                            <option value="Region B">Europe</option>
                        </select>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-light">
                        <span className="flex items-center gap-2"><div style={{width: 8, height: 8, borderRadius: '50%', background: '#10b981'}}></div> Live Data</span>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2" style={{ gap: '2rem' }}>
                    
                    {/* Main Sales Chart */}
                    <motion.div 
                        className="card" 
                        style={{ gridColumn: '1 / -1', overflow: 'hidden' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    > 
                        <div className="flex justify-between mb-4">
                            <h3>Revenue Trends</h3>
                            <FaInfoCircle title="Monthly revenue vs targets" style={{ color: 'var(--text-light)', cursor: 'help' }} />
                        </div>
                        <div style={{ height: '300px', width: '100%', position: 'relative' }}>
                            <Line options={{...chartOptions, maintainAspectRatio: false }} data={salesData} />
                        </div>
                    </motion.div>

                    {/* Customer Segments */}
                    <motion.div 
                        className="card"
                        style={{ overflow: 'hidden' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="flex justify-between mb-4">
                            <h3>Customer Segmentation</h3>
                        </div>
                         <div style={{ height: '300px', width: '100%', position: 'relative' }}>
                            <Doughnut options={{...chartOptions, maintainAspectRatio: false }} data={customerData} />
                        </div>
                    </motion.div>

                    {/* Forecast */}
                    <motion.div 
                        className="card"
                        style={{ overflow: 'hidden' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                         <div className="flex justify-between mb-4">
                            <h3>Q4 Forecast vs Actuals</h3>
                        </div>
                        <div style={{ height: '250px', width: '100%', position: 'relative' }}>
                            <Bar options={{...chartOptions, maintainAspectRatio: false }} data={forecastData} />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default DashboardSection;
