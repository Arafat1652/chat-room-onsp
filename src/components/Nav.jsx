import React from "react";
import "../index.css";

function Nav(props) {
  return (
    <div className="min-h-screen overflow-hidden">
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
      <div className="flex h-screen relative z-10">
        {/* <!-- Sidebar --> */}
        <div className="w-80 bg-[#f4fbf9] border-gray-700 flex flex-col perspective-card">
          <div className="card-3d h-full">
            {/* <!-- Header --> */}
            <div className="p-4 border-b border-gray-700 glass-effect">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src="https://lh3.googleusercontent.com/a/ACg8ocKglmNZhp-djrEiWhstceJqG7kyby7hUn0m3nix2w-WRmkjuTOH=s96-c"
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
            <div className="flex-1 overflow-y-auto custom-scrollbar">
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
                <div className="flex items-center space-x-3">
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
                      <span className="text-xs text-gray-400">12:30 PM</span>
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
            </div>
          </div>
        </div>

        {/* <!-- Chat Area --> */}
        <div className="flex-1 flex flex-col perspective-card">
          <div className="card-3d flex flex-col h-full">
            {/* <!-- Chat Header --> */}
            <div className="p-4 bg-[#EFF2F7] border-gray-400 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEzGmxEr-lR2UBo6OlAsl3eX0nIlSDKJLVQ&s"
                    alt="Sarah"
                    className="w-10 h-10 rounded-full floating"
                  />
                  <div>
                    <h3 className="font-semibold ">Applestore</h3>
                    <p className="text-sm text-green-400">online</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                    <i className="fas fa-video text-gray-400 hover:text-white"></i>
                  </button>
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                    <i className="fas fa-phone text-gray-400 hover:text-white"></i>
                  </button>
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                    <i className="fas fa-ellipsis-v text-gray-400 hover:text-white"></i>
                  </button>
                </div>
              </div>
            </div>
            {/* --------- price bar */}
            <div class="bg-[#eff2f7] p-4 shadow-lg flex justify-between items-center">
              <div class="flex items-center space-x-3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEzGmxEr-lR2UBo6OlAsl3eX0nIlSDKJLVQ&s"
                  class="w-12 h-12 rounded-md object-cover"
                />
                <div>
                  <h4 class="font-semibold text-sm">iPhone 11 Pro</h4>
                  <h5 class="text-sm text-gray-500">
                    BDT 6,000 -- Marketplace
                  </h5>
                  <h3 class="text-sm text-gray-500">
                    <span className="font-semibold">Owner : </span>Applestore
                  </h3>
                </div>
              </div>
              {/* <button class="px-3 py-1 bg-[#e2e5e9] rounded ">See Details</button> */}
              <a
                href="#_"
                class="inline-flex items-center px-3 py-2 border text-gray-500 bg-gray-100 rounded-md hover:bg-gray-200 hover:text-gray-600"
              >
                See Details
              </a>
            </div>
            {/* --------- price bar */}

            {/* <!-- Messages Area --> */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
              id="messagesArea"
            >
              {/* <!-- Received Message --> */}
              <div className="flex items-start space-x-2 message-bubble">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEzGmxEr-lR2UBo6OlAsl3eX0nIlSDKJLVQ&s"
                  alt="phone"
                  className="w-8 h-8 rounded-full"
                />
                <div className="max-w-xs lg:max-w-md">
                  <div class="bg-[#f0f0f0] p-3 rounded-lg rounded-tl-none shadow-sm max-w-xs">
                    <p>Hey there! How's it going?</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 ml-2">2:45 PM</p>
                </div>
              </div>

              {/* <!-- Sent Message --> */}
              <div className="flex items-end justify-end space-x-2 message-bubble">
                <div className="max-w-xs lg:max-w-md">
                  <div className="chat-gradient bg-[#2AB57D] rounded-2xl rounded-tr-sm p-3 shadow-lg">
                    <p className="">
                      It's going great! Just added some cool Images of this
                      phone. So you can see! 🚀
                    </p>
                  </div>
                  <div className="flex items-center justify-end mt-1 mr-2 space-x-1">
                    <p className="text-xs text-gray-400">2:46 PM</p>
                    <i className="fas fa-check-double text-blue-400 text-xs"></i>
                  </div>
                </div>
              </div>

              {/* <!-- Received Message --> */}
              <div className="flex items-start space-x-2 message-bubble">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsEzGmxEr-lR2UBo6OlAsl3eX0nIlSDKJLVQ&s"
                  alt="phone"
                  className="w-8 h-8 rounded-full"
                />
                <div className="max-w-xs lg:max-md">
                  <div class="bg-[#f0f0f0] p-3 rounded-lg rounded-tl-none shadow-sm max-w-xs">
                    <p>
                      Awesome! Can't wait to see it. The design looks really
                      modern! ✨
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 ml-2">2:47 PM</p>
                </div>
              </div>

              {/* <!-- Sent Message with Image --> */}
              <div className="flex items-end justify-end space-x-2 message-bubble">
                <div className="max-w-xs lg:max-w-md">
                  <div className="chat-gradient bg-[#2AB57D] rounded-2xl rounded-tr-sm p-3 shadow-lg">
                    <div className="bg-gray-200 rounded-lg p-3 mb-2">
                      <div className="flex  items-center space-x-2">
                        <i className="fas fa-image text-green-300"></i>
                        <span className="text-sm ">dashboard-preview.png</span>
                      </div>
                    </div>
                    <p className="">Here's a preview! What do you think?</p>
                  </div>
                  <div className="flex items-center justify-end mt-1 mr-2 space-x-1">
                    <p className="text-xs text-gray-400">2:48 PM</p>
                    <i className="fas fa-check-double text-blue-400 text-xs"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Message Input --> */}
            {/* <div className="p-4 border-t border-gray-700 glass-effect">
              <div className="flex items-center space-x-3">
                <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                  <i className="fas fa-paperclip text-gray-400 hover:text-white"></i>
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="w-full rounded-lg bg-[#EFF2F7] placeholder-gray-400 pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
                    id="messageInput"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 hover:bg-gray-600 rounded-full transition-colors">
                    <i className="fas fa-smile text-gray-400 hover:text-yellow-400"></i>
                  </button>
                </div>
                <button
                  className="p-3 bg-[#2AB57D] text-white chat-gradient rounded-full hover:scale-105 transition-transform shadow-lg"
                  id="sendButton"
                >
                  <i className="fas fa-paper-plane "></i>
                </button>
              </div>
            </div> */}

            <div class="p-3 border-t">
              <div class="flex items-center">
                <button class="text-gray-500 mx-2">
                  <i class="far fa-smile"></i>
                </button>
                <button class="text-gray-500 mx-2">
                  <i class="fas fa-paperclip"></i>
                </button>
                <button class="text-gray-500 mx-2">
                  <i class="fas fa-camera"></i>
                </button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  class="flex-1 bg-gray-100 rounded-lg py-2 px-4 focus:outline-none"
                />
                <button class="ml-2 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
                  <i class="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nav;
