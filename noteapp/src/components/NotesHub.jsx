import React, { useState, useRef } from 'react';
import { Eye, EyeOff, Camera, Lock, Mail, User, Plus, Edit2, Trash2, Share2, Download, Copy, Search, Moon, Sun, LogOut, Home, FileText, Video, Users, MessageSquare, Sparkles, Code, X } from 'lucide-react';


// Sample data
const sampleNotes = [
    { id: 1, title: 'Meeting Notes', content: 'Discussed Q4 targets...', type: 'text', isPublic: false, ownerId: 'user1' },
    { id: 2, title: 'Code Snippet', content: 'const greeting = () => console.log("Hello");', type: 'code', isPublic: true, ownerId: 'user1' },
    { id: 3, title: 'Project Ideas', content: 'AI-powered note app...', type: 'text', isPublic: true, ownerId: 'user1' }
];

const NotesHub = () => {
    const [currentPage, setCurrentPage] = useState('landing');
    const [, setIsAuthenticated] = useState(false);
    const [theme, setTheme] = useState('dark');
    const [showPassword, setShowPassword] = useState(false);
    const [user, setUser] = useState(null);
    const [notes, setNotes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [showNoteModal, setShowNoteModal] = useState(false);
    // const [editingNote, setEditingNote] = useState(null);
    const [faceRegistrationMode, setFaceRegistrationMode] = useState(false);
    const [capturedImages, setCapturedImages] = useState([]);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [newNote, setNewNote] = useState({
        title: '',
        content: '',
        type: 'text',
        isPublic: false
    });





    const generatePassword = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        let password = '';
        for (let i = 0; i < 12; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setFormData({ ...formData, password: password, confirmPassword: password });
    };

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setFaceRegistrationMode(true);
        } catch {
            alert('Camera access denied');
        }
    };

    const captureImage = () => {
        if (canvasRef.current && videoRef.current) {
            const context = canvasRef.current.getContext('2d');
            context.drawImage(videoRef.current, 0, 0, 320, 240);
            const imageData = canvasRef.current.toDataURL('image/jpeg');
            setCapturedImages([...capturedImages, imageData]);

            if (capturedImages.length >= 4) {
                stopCamera();
                alert('Face registered successfully! You can now use Face ID to login.');
                setFaceRegistrationMode(false);
                setCapturedImages([]);
            }
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop());
        }
        setFaceRegistrationMode(false);
    };

    const handleLogin = () => {
        if (formData.email && formData.password) {
            setUser({ name: 'Sahil Chaudhari', email: formData.email });
            setIsAuthenticated(true);
            setCurrentPage('dashboard');
            setNotes(sampleNotes);
        }
    };

    const handleSignup = () => {
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        if (formData.fullname && formData.email && formData.password) {
            setUser({ name: formData.fullname, email: formData.email });
            setIsAuthenticated(true);
            setCurrentPage('dashboard');
            setNotes(sampleNotes);
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUser(null);
        setCurrentPage('landing');
        setNotes([]);
    };

    const createNote = () => {
        if (newNote.title && newNote.content) {
            const note = {
                id: Date.now(),
                ...newNote,
                ownerId: 'user1',
                createdAt: new Date().toISOString()
            };
            setNotes([...notes, note]);
            setNewNote({ title: '', content: '', type: 'text', isPublic: false });
            setShowNoteModal(false);
        }
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    const copyNote = (content) => {
        navigator.clipboard.writeText(content);
        alert('Copied to clipboard!');
    };

    const filteredNotes = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterType === 'all' ||
            (filterType === 'public' && note.isPublic) ||
            (filterType === 'private' && !note.isPublic) ||
            (filterType === note.type);
        return matchesSearch && matchesFilter;
    });

    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;
        return strength;
    };

    const passwordStrength = getPasswordStrength(formData.password);

    // Landing Page
    if (currentPage === 'landing') {
        return (
            <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
                <nav className="fixed top-0 w-full backdrop-blur-lg bg-slate-950/80 border-b border-slate-800 z-50">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                        <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            NotesHub
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => setCurrentPage('login')} className="px-6 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                                Login
                            </button>
                            <button onClick={() => setCurrentPage('signup')} className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </nav>

                <section className="pt-32 pb-20 px-6">
                    <div className="max-w-6xl mx-auto text-center">
                        <h1 className="text-6xl md:text-8xl font-black mb-6">
                            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                                NotesHub
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto">
                            Your smart workspace for notes, code snippets, meetings, and collaboration. Powered by AI.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button onClick={() => setCurrentPage('signup')} className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold hover:scale-105 transition-all">
                                Get Started Free
                            </button>
                            <button className="px-8 py-4 bg-slate-800 rounded-xl font-bold hover:scale-105 transition-all">
                                Learn More
                            </button>
                        </div>
                    </div>
                </section>

                <section className="py-20 px-6 bg-slate-900/50">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-16">Features</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: <FileText size={32} />, title: 'Smart Notes', desc: 'Create, organize, and search notes effortlessly' },
                                { icon: <Code size={32} />, title: 'Code Snippets', desc: 'Save code with syntax highlighting' },
                                { icon: <Users size={32} />, title: 'Collaboration', desc: 'Share and collaborate in real-time' },
                                { icon: <Sparkles size={32} />, title: 'AI Assistant', desc: 'Get AI-powered suggestions and summaries' },
                                { icon: <Camera size={32} />, title: 'Face ID Login', desc: 'Secure biometric authentication' },
                                { icon: <Share2 size={32} />, title: 'Public Sharing', desc: 'Share notes publicly or keep them private' }
                            ].map((feature, idx) => (
                                <div key={idx} className="p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-cyan-500/50 transition-all">
                                    <div className="text-cyan-400 mb-4">{feature.icon}</div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-slate-400">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    // Login Page
    if (currentPage === 'login') {
        return (
            <div className={`min-h-screen flex items-center justify-center px-6 ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                            Welcome Back
                        </h1>
                        <p className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Login to NotesHub</p>
                    </div>

                    <div className={`p-8 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-slate-100'} border ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'} rounded-2xl backdrop-blur-lg`}>
                        <div className="mb-4">
                            <label className="block mb-2 text-sm font-medium">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={`w-full pl-10 pr-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block mb-2 text-sm font-medium">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className={`w-full pl-10 pr-12 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="Enter password"
                                />
                                <button
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-cyan-400"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleLogin}
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all mb-4"
                        >
                            Login
                        </button>

                        <button
                            onClick={startCamera}
                            className="w-full py-3 bg-purple-600 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2 mb-4"
                        >
                            <Camera size={20} /> Login with Face ID
                        </button>

                        <div className="text-center">
                            <button onClick={() => setCurrentPage('signup')} className="text-cyan-400 hover:underline">
                                Don't have an account? Sign up
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={() => setCurrentPage('landing')}
                        className={`mt-4 w-full py-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                        ← Back to Home
                    </button>
                </div>

                {faceRegistrationMode && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
                        <div className="bg-slate-900 p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-4">Face ID Login</h3>
                            <video ref={videoRef} autoPlay className="rounded-lg mb-4" width="320" height="240" />
                            <canvas ref={canvasRef} width="320" height="240" className="hidden" />
                            <p className="text-slate-400 mb-4">Images captured: {capturedImages.length}/5</p>
                            <div className="flex gap-4">
                                <button onClick={captureImage} className="px-6 py-3 bg-cyan-500 rounded-lg font-bold flex-1">
                                    Capture
                                </button>
                                <button onClick={stopCamera} className="px-6 py-3 bg-slate-700 rounded-lg font-bold">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // Signup Page
    if (currentPage === 'signup') {
        return (
            <div className={`min-h-screen flex items-center justify-center px-6 ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                            Create Account
                        </h1>
                        <p className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Join NotesHub today</p>
                    </div>

                    <div className={`p-8 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-slate-100'} border ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'} rounded-2xl backdrop-blur-lg`}>
                        <div className="mb-4">
                            <label className="block mb-2 text-sm font-medium">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    value={formData.fullname}
                                    onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                                    className={`w-full pl-10 pr-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 text-sm font-medium">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={`w-full pl-10 pr-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 text-sm font-medium flex justify-between">
                                Password
                                <button onClick={generatePassword} className="text-xs text-cyan-400 hover:underline">
                                    Generate
                                </button>
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className={`w-full pl-10 pr-12 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="Create password"
                                />
                                <button
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-cyan-400"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            {formData.password && (
                                <div className="mt-2">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div
                                                key={i}
                                                className={`h-1 flex-1 rounded ${i <= passwordStrength
                                                    ? passwordStrength === 1
                                                        ? 'bg-red-500'
                                                        : passwordStrength === 2
                                                            ? 'bg-yellow-500'
                                                            : passwordStrength === 3
                                                                ? 'bg-blue-500'
                                                                : 'bg-green-500'
                                                    : 'bg-slate-700'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        {passwordStrength === 1 && 'Weak'}
                                        {passwordStrength === 2 && 'Fair'}
                                        {passwordStrength === 3 && 'Good'}
                                        {passwordStrength === 4 && 'Strong'}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="mb-6">
                            <label className="block mb-2 text-sm font-medium">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className={`w-full pl-10 pr-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="Confirm password"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleSignup}
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all mb-4"
                        >
                            Create Account
                        </button>

                        <button
                            onClick={startCamera}
                            className="w-full py-3 bg-purple-600 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2 mb-4"
                        >
                            <Camera size={20} /> Register Face ID
                        </button>

                        <div className="text-center">
                            <button onClick={() => setCurrentPage('login')} className="text-cyan-400 hover:underline">
                                Already have an account? Login
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={() => setCurrentPage('landing')}
                        className={`mt-4 w-full py-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                        ← Back to Home
                    </button>
                </div>

                {faceRegistrationMode && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
                        <div className="bg-slate-900 p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-4">Register Face ID</h3>
                            <p className="text-slate-400 mb-4">Capture 5 images from different angles</p>
                            <video ref={videoRef} autoPlay className="rounded-lg mb-4" width="320" height="240" />
                            <canvas ref={canvasRef} width="320" height="240" className="hidden" />
                            <p className="text-slate-400 mb-4">Images captured: {capturedImages.length}/5</p>
                            <div className="flex gap-4">
                                <button onClick={captureImage} className="px-6 py-3 bg-cyan-500 rounded-lg font-bold flex-1">
                                    Capture
                                </button>
                                <button onClick={stopCamera} className="px-6 py-3 bg-slate-700 rounded-lg font-bold">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // Dashboard
    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
            {/* Navbar */}
            <nav className={`fixed top-0 w-full ${theme === 'dark' ? 'bg-slate-950/80' : 'bg-white/80'} backdrop-blur-lg border-b ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'} z-40`}>
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        NotesHub
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className={`p-2 ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'} rounded-lg`}
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center font-bold">
                                {user?.name?.charAt(0)}
                            </div>
                            <span className="hidden md:block">{user?.name}</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </nav>

            <div className="pt-20 flex">
                {/* Sidebar */}
                <aside className={`fixed left-0 top-20 bottom-0 w-64 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-slate-50'} border-r ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'} p-6 hidden md:block`}>
                    <nav className="space-y-2">
                        {[
                            { icon: <Home size={20} />, label: 'Dashboard' },
                            { icon: <FileText size={20} />, label: 'My Notes' },
                            { icon: <Video size={20} />, label: 'Videos' },
                            { icon: <Users size={20} />, label: 'Friends' },
                            { icon: <MessageSquare size={20} />, label: 'Discussions' },
                            { icon: <Sparkles size={20} />, label: 'AI Assistant' }
                        ].map((item, idx) => (
                            <button
                                key={idx}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-slate-200'} transition-colors`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-64 p-6">
                    <div className="max-w-6xl mx-auto">
                        {/* Search and Filter */}
                        <div className="mb-8 flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search notes..."
                                    className={`w-full pl-10 pr-4 py-3 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                />
                            </div>
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className={`px-4 py-3 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                            >
                                <option value="all">All Notes</option>
                                <option value="public">Public</option>
                                <option value="private">Private</option>
                                <option value="text">Text</option>
                                <option value="code">Code</option>
                            </select>
                            <button
                                onClick={() => setShowNoteModal(true)}
                                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg flex items-center gap-2"
                            >
                                <Plus size={20} /> New Note
                            </button>
                        </div>

                        {/* Notes Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredNotes.map((note) => (
                                <div
                                    key={note.id}
                                    className={`p-6 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-slate-100'} border ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'} rounded-2xl hover:border-cyan-500/50 transition-all group`}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-2">
                                            {note.type === 'code' && <Code size={16} className="text-cyan-400" />}
                                            {note.type === 'text' && <FileText size={16} className="text-blue-400" />}
                                            <span className={`text-xs px-2 py-1 rounded ${note.isPublic ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                                {note.isPublic ? 'Public' : 'Private'}
                                            </span>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1 hover:bg-slate-800 rounded">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => copyNote(note.content)} className="p-1 hover:bg-slate-800 rounded">
                                                <Copy size={16} />
                                            </button>
                                            <button onClick={() => deleteNote(note.id)} className="p-1 hover:bg-red-500/20 text-red-500 rounded">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{note.title}</h3>
                                    <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} line-clamp-3 mb-4`}>
                                        {note.content}
                                    </p>
                                    <button className="text-cyan-400 text-sm hover:underline flex items-center gap-2">
                                        <Share2 size={14} /> Share
                                    </button>
                                </div>
                            ))}
                        </div>

                        {filteredNotes.length === 0 && (
                            <div className="text-center py-20">
                                <FileText size={64} className="mx-auto text-slate-600 mb-4" />
                                <p className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>
                                    No notes found. Create your first note!
                                </p>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* New Note Modal */}
            {showNoteModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
                    <div className={`w-full max-w-2xl ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'} rounded-2xl p-8`}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">Create New Note</h2>
                            <button onClick={() => setShowNoteModal(false)} className="p-2 hover:bg-slate-800 rounded-lg">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block mb-2 text-sm font-medium">Title</label>
                                <input
                                    type="text"
                                    value={newNote.title}
                                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                                    className={`w-full px-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                    placeholder="Note title..."
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium">Type</label>
                                <select
                                    value={newNote.type}
                                    onChange={(e) => setNewNote({ ...newNote, type: e.target.value })}
                                    className={`w-full px-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none`}
                                >
                                    <option value="text">Text</option>
                                    <option value="code">Code</option>
                                    <option value="link">Link</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium">Content</label>
                                <textarea
                                    value={newNote.content}
                                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                                    className={`w-full px-4 py-3 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'} border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none h-40`}
                                    placeholder="Write your note..."
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="isPublic"
                                    checked={newNote.isPublic}
                                    onChange={(e) => setNewNote({ ...newNote, isPublic: e.target.checked })}
                                    className="w-5 h-5 accent-cyan-500"
                                />
                                <label htmlFor="isPublic" className="text-sm">Make this note public</label>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={createNote}
                                    className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg"
                                >
                                    Create Note
                                </button>
                                <button
                                    onClick={() => setShowNoteModal(false)}
                                    className={`px-6 py-3 ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'} rounded-lg font-bold`}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotesHub;