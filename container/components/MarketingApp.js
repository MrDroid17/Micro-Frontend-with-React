import { mount } from 'marketing/Marketing';
import React, { useEffect, useRef } from 'react';

const MarketingApp = () => {
    const ref = useRef(null);

    useEffect(() => {
        mount(ref.current);
    },[])

    return <div ref={ref} />
}

export default MarketingApp;