import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const LandingPage = () => {
  const scrollToInfo = () => {
    const infoSection = document.getElementById('info-section');
    if (infoSection) {
      infoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="flex justify-between items-center p-6">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-white">FloatChat</h1>
        </div>
        <div className="flex gap-4">
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>
          <Link to="/signup">
            <Button variant="destructive">Sign Up</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-24">
        <div className="w-full md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to FloatChat
          </h1>
          <p className="text-xl mb-8 text-softgrey">
            The next generation conversational platform with powerful visualization tools.
            Connect, chat, and visualize your data in one seamless experience.
          </p>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="destructive" size="lg">Get Started</Button>
            </Link>
            <Button variant="secondary" size="lg" onClick={scrollToInfo}>
              Learn More
            </Button>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-full max-w-md bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-2xl">
            <div className="h-64 bg-gradient-to-br from-aqua/30 to-teal/30 rounded-lg flex items-center justify-center">
              <img src="/assets/ocean.jpg" alt="Ocean Wave" className="w-full h-full object-contain" />
            </div>
            {/* <div className="mt-4 space-y-2">
              <div className="h-4 bg-white/20 rounded-full w-3/4"></div>
              <div className="h-4 bg-white/20 rounded-full w-1/2"></div>
              <div className="h-4 bg-white/20 rounded-full w-5/6"></div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="info-section" className="px-6 md:px-20 py-16 bg-softgrey/10 backdrop-blur-sm">
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose FloatChat?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-2">Smart Conversations</h3>
            <p className="text-softgrey">Engage with our AI-powered chatbot for intelligent conversations and insights.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Data Visualization</h3>
            <p className="text-softgrey">Transform your data into beautiful, interactive visualizations.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure Platform</h3>
            <p className="text-softgrey">Your data is protected with enterprise-grade security and encryption.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-20 py-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-white/60">© 2023 FloatChat. All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-white/60 hover:text-white">Terms</a>
            <a href="#" className="text-white/60 hover:text-white">Privacy</a>
            <a href="#" className="text-white/60 hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;