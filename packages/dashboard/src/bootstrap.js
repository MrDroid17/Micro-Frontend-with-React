import { createApp } from 'vue';
import Dashboard from './components/Dashboard.vue';
// mount fn to start up the app

const mount = (el) => {
    const app = createApp(Dashboard);
    app.mount(el); // this mount fn is from vue, not react
 
}

// if we are in development and in isolation
if (process.env.NODE_ENV === "development") {
    const dashboardDevRoot = document.querySelector('#_dashboard-root');

    // call mount immediately
    if (dashboardDevRoot) mount(dashboardDevRoot);
}

// we are running through container
export { mount };