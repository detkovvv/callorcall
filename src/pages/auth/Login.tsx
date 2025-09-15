import type { FC } from 'react';

export const Login: FC = () => {
    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <form>
                <input type="email" placeholder="Email" className="border p-2 mb-2 w-full" />
                <input type="password" placeholder="Password" className="border p-2 mb-2 w-full" />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 mt-2">
                    Login
                </button>
            </form>
        </div>
    );
};
