import { useState } from 'react';
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import Breadcrumb from '../components/Breadcrumb';

function AdminLayout({children}){
    const [sidebarOpen, setSidebarOpen] = useState(false)
    return (
        <div className='admin-layout'>
            <Navbar onToggleSidebar = {() => setSidebarOpen(!sidebarOpen)} />
            
            <Sidebar isOpen={sidebarOpen} />

            {sidebarOpen && (
                <div className='sidebar-overlay' onClick={() => setSidebarOpen(false)}/>
            )}

            <main className='content'>
                <Breadcrumb/>
                {children}
            </main>

            <Footer/>
        </div>
    );
}

export default AdminLayout;