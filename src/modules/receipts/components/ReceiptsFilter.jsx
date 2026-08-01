import {useState, useEffect} from 'react';
import FormField from "../../../common/FormField";
import { Form } from 'react-router-dom';

function ReceiptsFilter({onSearch, onCreate, isMobile = false}){
    const [form, setForm] = useState({
        code: '', custotmer: '', date_start: '', date_end: ''
    });

    const [show, setShow] = useState(false);

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    }

    const handleSearch = () => {
        onSearch && onSearch(form);
        if(isMobile) setShow(false);
    }
}

export default ReceiptsFilter;