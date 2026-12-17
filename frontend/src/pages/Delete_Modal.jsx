import React, { useState } from "react";

function Delete_Modal({ website, setOpenDeleteModal }) {

    const [guideData, setGuideData] = useState(null);

    const [loading, setLoading] = useState(false);

    const [find,setFind] = useState(true)


    const handleDeleteGuide = async () => {

        try {

            setLoading(true);

            const response = await fetch(
                `http://localhost:5000/api/v1/delete-guide/${website.name}`
            );

            const data = await response.json();
            if(data.success){
            setGuideData(data);
            setLoading(false);
            }
            else{
                setGuideData(null);
                setLoading(false);
                setFind(false)
            }
            console.log(data);

           

        } catch (error) {

            console.log(error);

            alert("Unable to fetch delete guide");

            setLoading(false);

        }

    };

    const getDifficultyColor = (difficulty) => {

        switch (difficulty) {

            case "easy":
                return "text-green-500";

            case "medium":
                return "text-yellow-500";

            case "hard":
                return "text-red-500";

            case "impossible":
                return "text-black";

            default:
                return "text-gray-500";

        }

    };

    return (

        <div className="fixed inset-0 bg-black/5 flex justify-center items-center p-5 z-50">

            <div className="bg-white w-full max-w-md rounded-3xl p-8 relative  shadow-gray-900 shadow-lg">

                {/* Close Button */}

                <button
                    onClick={() => setOpenDeleteModal(false)}
                    className="absolute top-3 right-5 text-3xl cursor-pointer"
                >
                    ×
                </button>

                {/* Heading */}

                <h1 className="text-3xl font-bold text-gray-800">

                    Delete {website.name} Account

                </h1>

                {/* Warning Box */}

                <div className="mt-5 bg-red-50 border border-red-200 rounded-2xl p-5">

                    <p className="text-red-600 font-semibold">
                        This account may contain:
                    </p>

                    <ul className="list-disc ml-5 mt-3 text-gray-700 space-y-1">

                        <li>Saved Data</li>

                        <li>Subscriptions</li>

                        <li>Purchases</li>

                        <li>Personal Information</li>

                    </ul>

                </div>

                {/* Message */}

                <p className="mt-5 text-gray-600">

                    We will help you find the official account deletion guide.

                </p>

                {/* Guide Data */}
                {
                    !find && (
                        <div className="text-3xl font-bold text-gray-800 pt-2">
                            Sorry Delete Guide Not found for {website.name}!
                        </div>
                    )
                }

                {
                    guideData && (

                        <div className="mt-6 bg-gray-100 rounded-2xl p-5">

                            <h2 className="text-2xl font-bold text-gray-800">

                                Delete Guide Found

                            </h2>

                            {/* Difficulty */}

                            <div className="mt-4">

                                <p className="text-lg">

                                    Difficulty:

                                    <span
                                        className={`ml-2 capitalize font-bold ${getDifficultyColor(guideData.difficulty)}`}
                                    >

                                        {guideData.difficulty}

                                    </span>

                                </p>

                            </div>

                            {/* Notes */}

                            <div className="mt-4">

                                <p className="font-semibold text-gray-800">

                                    Notes:

                                </p>

                                <p className="text-gray-600 mt-1">

                                    {guideData.notes || "No additional notes available."}

                                </p>

                            </div>

                            {/* Open Official Page */}

                            <button
                                onClick={() =>
                                    window.open(guideData.deleteUrl, "_blank")
                                }
                                className="mt-6 w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition"
                            >

                                Open Official Delete Page

                            </button>

                        </div>

                    )
                }

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                    <button
                        onClick={() => setOpenDeleteModal(false)}
                        className="flex-1 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition cursor-pointer"
                    >

                        Cancel

                    </button>

                    <button
                        onClick={handleDeleteGuide}
                        className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition cursor-pointer"
                    >

                        {
                            loading
                                ? "Finding Guide..."
                                : "Open Guide"
                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Delete_Modal;