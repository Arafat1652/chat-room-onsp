import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from '../components/Nav';
import Chatroom from '../components/Chatroom';

const MainLayout = () => {
    return (
        <div>
            <Chatroom/>
            {/* <Nav/> */}
            <Outlet/>
        </div>
    );
};

export default MainLayout;