import React, { useEffect, useState } from "react";
import Manage_modal from "./Manage_modal";
import Delete_Modal from "./Delete_Modal";
import Risk from "./Risk";

function Upload() {

  const [websites, setWebsites] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openRiskModal, setOpenRiskModal] = useState(false);
  const [selectedWebsite, setSelectedWebsite] = useState({
    name: "h",
    category: "c",
    status: "s",
    domain: "d",
    lastLoggedIn:"l",
    email:"e"
  });

  useEffect(() => {


    console.log("hii");

    const params = new URLSearchParams(window.location.search);

    const websitesData = params.get("websites");

    if (websitesData) {

      setWebsites(JSON.parse(websitesData));

    }

  }, []);


  return (

    <div className="min-h-screen bg-gray-100 p-8">


      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Detected Websites
        </h1>

        <p className="text-gray-500 mt-2">
          Websites detected from your Gmail account
        </p>

      </div>



      {
        websites.length > 0 ? (
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {
             
              
              websites.map((website, index) =>(
              
               
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
                >


                  <img
                    src={`https://logo.clearbit.com/${website.domain}`}
                    alt={website.name}
                    className="w-14 h-14 rounded-xl mb-4"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />

                  <div
                    className="w-14 h-14 rounded-xl bg-black text-white hidden items-center justify-center text-2xl font-bold mb-4"
                  >

                    {website.name.charAt(0).toUpperCase()}

                  </div>

                  {/* Website Name */}

                  <h2 className="text-2xl font-semibold text-gray-800 capitalize">
                    {website.name}
                  </h2>


                  <p className="text-gray-500 mt-2 text-sm">
                    Account detected from Gmail activity
                  </p>

                  <div className="mt-5 flex gap-3">

                    <button
                      className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer"
                      onClick={() => {
                        setOpenModal(true);
                        setSelectedWebsite(website)
                      }}
                    >
                      Details
                    </button>

                    <button
                      className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setSelectedWebsite(website)
                      }}
                    >
                      Remove
                    </button>
                    <button
                      className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                      onClick={() => {
                        setOpenRiskModal(true);
                        setSelectedWebsite(website)
                      }}
                    >
                      Risk
                    </button>

                  </div>
                  {
                    openModal && <Manage_modal
                    website={selectedWebsite}
                    setOpenModal={setOpenModal}
                    />
                  }
                  {
                    openDeleteModal && <Delete_Modal
                    website={selectedWebsite}
                    setOpenDeleteModal={setOpenDeleteModal}
                    />
                  }
                  {
                    openRiskModal && <Risk
                    website={selectedWebsite}
                    setOpenRiskModal={setOpenRiskModal}
                    />
                  }
                  

                </div>

              ))
            }

          </div>

        ) : (

          <div className="flex items-center justify-center h-[60vh]">

            <h1 className="text-2xl text-gray-500">
              No Websites Detected
            </h1>

          </div>

        )
      }

    </div>

  );
}

export default Upload;