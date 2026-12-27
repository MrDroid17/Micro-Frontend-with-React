import { mount } from 'dashboard/Dashboard';
import React, { useEffect, useRef } from 'react';
import { useHistory } from 'react-router-dom';

const DashboardApp = ({onSignIn}) => {
    const ref = useRef(null);

    useEffect(() => {
        mount(ref.current);
    }, [])
    

    return <div ref={ref} />
}

export default DashboardApp;