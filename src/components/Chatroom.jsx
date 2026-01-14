import React from 'react';
import Messages from './Messages';
import { Link } from 'react-router-dom';

const Chatroom = () => {
    return (
        <div className="min-h-screen">
      <div className="fixed inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* <!-- Main Container --> */}
      <div className="h-screen relative z-10">
        {/* <!-- Sidebar --> */}
        <div className=" bg-[#f4fbf9] flex flex-col h-screen overflow-hidden">
          <div className="card-3d flex flex-col min-h-0 h-full">
            {/* <!-- Header --> */}
            <div className="p-4 border-b border-gray-700 glass-effect shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      alt="Profile"
                      className="w-10 h-10 rounded-full ring-2 ring-green-400 floating"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-800 online-indicator"></div>
                  </div>
                  <div>
                    <h2 className="font-semibold ">Nicole Shalom</h2>
                    <p className="text-xs text-gray-400">Buyer</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                    <i className="fas fa-ellipsis-v text-gray-400"></i>
                  </button>
                </div>
              </div>

              <h2 className="text-2xl font-semibold my-5">Chats</h2>

              {/* <!-- Search --> */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search messages or users"
                  className="w-full bg-[#CAEDDF]  placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
                />
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
            </div>

            {/* <!-- Chat List --> */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar">
              {/* <!-- Chat Item 1 --> */}
              <div className="chat-hover glass-effect p-4 border-b border-gray-700 cursor-pointer relative">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://img.drz.lazcdn.com/static/bd/p/706c407395bba47d3ce67fc93baf14b9.png_960x960q80.png_.webp"
                      alt="John"
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-800"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold truncate">Gadget</h3>
                      <span className="text-xs text-gray-400">2:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                        Hey! tell me about it.
                      </p>
                      <div className="flex items-center space-x-1">
                        <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                          <span className="text-xs text-black font-bold">
                            3
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* <!-- Chat Item 2 - Active --> */}
              <div className="chat-hover p-4 border-b cursor-pointer bg-[#dff4ec] bg-opacity-20 border-l-4 border-green-400">
                <Link to="messages" className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEzGmxEr-lR2UBo6OlAsl3eX0nIlSDKJLVQ&s"
                      alt="phone"
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-gray-800"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold truncate">Applestore</h3>
                      <span className="text-xs text-gray-400">1:45 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <div className="typing-indicator w-2 h-2 bg-green-400 rounded-full"></div>
                        <p className="text-sm text-green-400">typing...</p>
                      </div>
                      <i className="fas fa-check-double text-blue-400"></i>
                    </div>
                  </div>
                </Link>
              </div>

              {/* <!-- Chat Item 3 --> */}
              <div className="chat-hover p-4 border-gray-700 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://www.comforttechnology.com.bd/wp-content/uploads/2024/04/macbook-pro-13-inch-4.jpg"
                      alt="laptop"
                      className="w-12 h-12 rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold  truncate">Laptop</h3>
                      <span className="text-xs text-gray-400">12:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                         Tell me about the version.
                      </p>
                      <i className="fas fa-check-double text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Chat Item 3 --> */}
              <div className="chat-hover p-4 border-gray-700 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://olympicsa.co.za/wp-content/uploads/2024/02/01.Olympic-Bounce-Men-Blue-Feature-image-Side-A-1080px-x-1080px-jpg-600x600.webp"
                      alt="Mike"
                      className="w-12 h-12 rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold  truncate">Snkears</h3>
                      <span className="text-xs text-gray-400">11:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                        Thanks for the information! 🙏
                      </p>
                      <i className="fas fa-check-double text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Chat Item 3 --> */}
              <div className="chat-hover p-4 border-gray-700 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://img.drz.lazcdn.com/static/bd/p/0752d71f2e7e674c3d6a4acafdbdaf8f.jpg_720x720q80.jpg"
                      alt="Mike"
                      className="w-12 h-12 rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold  truncate">Watch</h3>
                      <span className="text-xs text-gray-400">10:02 AM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                        Hey!
                      </p>
                      <i className="fas fa-check-double text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Chat Item 3 --> */}
              <div className="chat-hover p-4 border-gray-700 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://scontent-sin11-2.xx.fbcdn.net/v/t39.84726-6/613645606_1684878109158017_4089422423872757657_n.jpg?stp=c0.43.261.261a_dst-jpg_p261x260_tt6&_nc_cat=101&ccb=1-7&_nc_sid=92e707&_nc_eui2=AeHv8kfldkfk-aeNvhPfEAbX-btNzOh8NXf5u03M6Hw1d8XrviETYB5BQoMSiEmaZSiLDzDvOIQeUG-dmDh1HMK1&_nc_ohc=QZ_2Ldd4cncQ7kNvwFN3OaL&_nc_oc=AdnMfbUnobvXps_JD2CVeScDaQ0Q5czK7hdecC-YDzT1vh-F810kEuSDgBw_Gtb2F9hNoJFHGzn6lEiPk1EZioC4&_nc_zt=14&_nc_ht=scontent-sin11-2.xx&_nc_gid=1y6fLzDwELC6eDUWfEYaFQ&oh=00_Afr8yKGslNZEzBvMoiGGIaKtwl5VqLVOaBblzj4GhEzovw&oe=696D122C"
                      alt="Mike"
                      className="w-12 h-12 rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold  truncate">Snkears</h3>
                      <span className="text-xs text-gray-400">12:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                        Okay I will.
                      </p>
                      <i className="fas fa-check-double text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Chat Item 3 --> */}
              <div className="chat-hover p-4 border-gray-700 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://i1.adis.ws/i/canon/ecom-camera-dept-dslr-19-800-as?w=940&bg=white&fmt=webp&qlt=80&sm=aspect&aspect=1:1"
                      alt="Mike"
                      className="w-12 h-12 rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold  truncate">Camera</h3>
                      <span className="text-xs text-gray-400">9:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-400 truncate">
                        Hello
                      </p>
                      <i className="fas fa-check-double text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
            


            </div>
          </div>
        </div>

          {/* <Messages/> */}

      </div>
    </div>
    );
};

export default Chatroom;