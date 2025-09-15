import { createBrowserRouter } from 'react-router';
import { DefaultLayout } from '@/layouts/DefaultLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';

import { Login } from '@/pages/auth/Login';
import { Register } from '@/pages/auth/Register';
import { Home } from '@/pages/dashboard/Home';
import { Profile } from '@/pages/dashboard/Profile';
import { Settings } from '@/pages/dashboard/Settings';
import { NotFound } from '@/pages/errors/NotFound';

import { ServiceUnavailable } from '@/pages/errors/ServiceUnavailable';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <DefaultLayout />,
        errorElement: <NotFound />,
        children: [
            {
                path: 'auth',
                element: <AuthLayout />,
                children: [
                    { path: 'login', element: <Login /> },
                    { path: 'register', element: <Register /> },
                ],
            },
            {
                path: 'dashboard',
                element: <DashboardLayout />,
                children: [
                    { index: true, element: <Home /> },
                    { path: 'profile', element: <Profile /> },
                    { path: 'settings', element: <Settings /> },
                ],
            },
            {
                path: '503',
                element: <ServiceUnavailable />,
            },
        ],
    },
]);
