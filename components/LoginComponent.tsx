import React, { useState } from 'react';

const InputField = ({ id, label, type, placeholder, value, onChange }: { id: string; label: string; type: string; placeholder: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }) => (
    <div className="mb-5">
        <label htmlFor={id} className="block text-sm font-medium text-[#8898aa] mb-2">
            {label}
        </label>
        <input
            type={type}
            id={id}
            name={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required
            className="w-full bg-[#1e2433] border border-[#2d3748] rounded-md text-white px-3 py-3 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
    </div>
);

const LoginComponent: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Trim whitespace from inputs for robust comparison
        if (email.trim() === 'broker@babilonia.com' && password.trim() === 'babilonia') {
            onLoginSuccess();
        } else {
            alert('Invalid credentials. Please try again.');
        }
    }
    
    return (
        <div className="w-full max-w-[400px] bg-[#161b22] p-10 rounded-xl shadow-2xl relative">
            <header className="mb-8">
                <div>
                    <h1 className="text-white text-[28px] font-bold">
                        Babylon<sup className="text-sm top-[-0.7em]">&reg;</sup>
                    </h1>
                    <p className="text-[#8898aa] text-[16px] tracking-[3px] -mt-1">
                        Finance
                    </p>
                </div>
            </header>

            <h2 className="text-white text-2xl mt-[30px] mb-6">Log in</h2>

            <form onSubmit={handleSubmit}>
                <InputField id="email" label="Email" type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <InputField id="password" label="Password" type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                
                <div className="text-right mb-[25px]">
                    <a href="#" className="text-sm text-blue-500 hover:text-blue-400 underline transition">
                        Forgot my password
                    </a>
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] text-white font-bold py-3 rounded-md border-none hover:from-[#4b8df7] hover:to-[#2e5ee9] transition duration-300 ease-in-out transform hover:scale-105"
                >
                    Enter
                </button>
            </form>

            <footer className="absolute bottom-4 right-6">
                <p className="text-[#6b7280] text-xs">V14.1.222</p>
            </footer>
        </div>
    );
};

export default LoginComponent;