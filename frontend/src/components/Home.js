const Home = () => {
  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 py-12">
      <div className="flex-1 text-center md:text-left space-y-6">
        <div className="flex justify-center md:justify-start">
          <img
            src="/logo.png"
            alt="AttendPro Logo"
            className="w-20 h-20 object-contain rounded-2xl shadow-sm bg-white p-1 border border-gray-100"
          />
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          Welcome to <span className="text-blue-600">AttendPro</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
          Streamline your employee attendance management with real-time reports, automated tracking, and detailed stats overview.
        </p>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a href="/login" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-md transition duration-200">
            Get Started
          </a>
          <a href="#features" className="bg-gray-100 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 shadow-sm transition duration-200 border border-gray-200">
            Learn More
          </a>
        </div>
      </div>
      <div className="flex-1 flex justify-center">
        <img
          src="/hero-banner.png"
          alt="AttendPro Presentation"
          className="w-full max-w-lg rounded-2xl shadow-xl border border-gray-100 bg-white"
        />
      </div>
    </div>
  );
};

export default Home;