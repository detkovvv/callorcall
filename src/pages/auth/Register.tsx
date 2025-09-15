import type { FC } from 'react';

export const Register: FC = () => {
    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-4">Register</h2>
            <form>
                <input type="text" placeholder="Username" className="border p-2 mb-2 w-full" />
                <input type="email" placeholder="Email" className="border p-2 mb-2 w-full" />
                <input type="password" placeholder="Password" className="border p-2 mb-2 w-full" />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 mt-2">
                    Register
                </button>
            </form>
        </div>
    );
};
