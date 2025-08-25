const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold mb-6 text-center text-yellow-600">About MyMeal Hub</h1>

      <center>
        <p className="mb-6 text-lg">
        <strong>MyMeal Hub</strong> is your one-stop solution for discovering local restaurants,
        browsing their menus, and placing food pickup orders — all from the comfort of your device.
        Whether you're a hungry customer or a restaurant owner, MyMeal Hub connects both worlds seamlessly.
      </p>
      </center>

      <center>
        <h2 className="text-2xl font-semibold mt-10 mb-3">For Customers</h2>
        
      <p className="mb-6">
        Easily explore a wide variety of restaurants, search by cuisine, and place your pickup orders in just a few clicks.
        No more phone calls or confusion — just browse, tap, and go!
      </p> 
      </center>

      <center>
        <h2 className="text-2xl font-semibold mt-10 mb-3">For Restaurants</h2>
      
      <p className="mb-6">
        MyMeal Hub gives restaurants the tools to manage their profile, update menus, and receive pickup orders directly.
        It's fast, simple, and helps reach more local customers.
      </p> </center>

      <center>
        <h2 className="text-2xl font-semibold mt-10 mb-3">Our Mission</h2>
      
      <p>
        We’re here to simplify food pickup. No delivery drama. No extra fees.
        Just direct access to great meals around you.
      </p></center>

      <p className="text-center mt-12 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} MyMeal Hub. Built with ❤️ by Murtadaa Aliu.
      </p>
    </div>
  );
};

export default AboutPage;
