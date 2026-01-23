import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import Breadcrumb from '../components/Breadcrumb';

function AdminLayout(){

    const [sidebarOpen, setSidebarOpen] = useState(false)

    const handleItemClick = () => {
        if(window.innerWidth < 992){
            setSidebarOpen(false);
        }
    }

    return (
        <div className='admin-layout'>
            <Navbar onToggleSidebar = {() => setSidebarOpen(!sidebarOpen)} />
            
            <Sidebar 
                isOpen={sidebarOpen} 
                onItemClick={handleItemClick}
            />

            {sidebarOpen && (
                <div className='sidebar-overlay' onClick={() => setSidebarOpen(false)}/>
            )}

            <main className='content'>
                <Breadcrumb/>
                <div className="content-body">
                    <Outlet/>
                </div>
            </main>
            <div id="modal-root"></div>
            <Footer/>
        </div>
    );
}

export default AdminLayout;