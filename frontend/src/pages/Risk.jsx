import React from 'react'
import axios from "axios"
import { useState, useEffect } from 'react'

const Risk = ({ website, setOpenRiskModal }) => {

    const [riskData, setRiskData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    async function handleAnalyze() {

        try {

            const websiteData = {
                website: website.name,
                category: website.category,
                lastActiveBefore: website.lastLoggedIn,
                has2FA: false,
                breached: true,
                https: true,
            };

            const response = await axios.post(
                "http://localhost:5000/api/v1/risk/analyze",
                {
                    websiteData,
                    email: website.email,
                    domain: website.domain
                }
            );

            const data = response.data;

            setRiskData(data.riskData);

        } catch (err) {

            console.log(err);

            setError(true);

        } finally {

            setLoading(false);

        }
    }

    useEffect(() => {

        handleAnalyze();

    }, []);

    return (

        <div className='bg-black/10 fixed inset-0 flex justify-center items-center p-8 z-50'>

            <div className='bg-white relative flex flex-col gap-4 min-w-md max-w-2xl rounded-3xl shadow-gray-900 shadow-lg transition-shadow p-8'>

                <button
                    onClick={() => setOpenRiskModal(false)}
                    className='absolute top-4 right-5 text-2xl cursor-pointer'
                >
                    ×
                </button>

                {
                    loading ? (

                        <div className='flex flex-col items-center gap-4 py-10'>

                            <div className='w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'>
                            </div>

                            <p className='text-2xl font-semibold'>
                                Analyzing Risk...
                            </p>

                        </div>

                    ) : riskData ? (

                        <div className='flex flex-col gap-4'>

                            <h1 className='text-4xl font-serif font-extrabold'>
                                {riskData.website} Account
                            </h1>

                            <h2 className='text-3xl font-serif font-bold'>
                                Risk Score:
                                <span className='text-blue-500 ml-2'>
                                    {riskData.riskPercentage}
                                </span>
                            </h2>

                            <h2 className='text-3xl font-serif font-bold'>
                                Risk Level:
                                <span className='text-green-500 ml-2'>
                                    {riskData.riskLevel}
                                </span>
                            </h2>

                            <div>

                                <h2 className='text-3xl font-serif font-bold mb-2'>
                                    Reasons:
                                </h2>

                                <ul className='list-disc ml-5 flex flex-col gap-1'>
                                    {
                                        riskData.reasons?.map((reason, index) => (
                                            <li key={index}>
                                                {reason}
                                            </li>
                                        ))
                                    }
                                </ul>

                            </div>

                            <div>

                                <h2 className='text-3xl font-serif font-bold mb-2'>
                                    Suggestions:
                                </h2>

                                <ul className='list-disc ml-5 flex flex-col gap-1'>
                                    {
                                        riskData.suggestions?.map((suggestion, index) => (
                                            <li key={index}>
                                                {suggestion}
                                            </li>
                                        ))
                                    }
                                </ul>

                            </div>

                        </div>

                    ) : error ? (

                        <div className='text-red-500 text-xl text-center py-10'>
                            Sorry, We are not able to analyze Risk
                        </div>

                    ) : null
                }

            </div>

        </div>
    )
}

export default Risk