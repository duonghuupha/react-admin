import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function AdminLayout({children}){
    return (
        <div className='admin-layout'>
            <Navbar/>
            <Sidebar/>
            <main className='content'>
                {children}
            </main>
        </div>
    );
}

export default AdminLayout;