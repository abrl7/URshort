export default function Contact() {
  return (
    <>
    <div>this is just a prototype contact page it wont work aaile because this app is not in production level</div>
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-purple-50">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-center mb-4">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Have questions, suggestions, or feedback? We'd love to hear from you.
        </p>

        <form className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring"
              />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring"
              />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring"
              />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90"
            >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-center text-gray-600">
          <p>Email: sthaabiral84@gmail.com</p>
          <p>Response time: Within 24 hours</p>
        </div>
      </div>
    </div>
              </>
  );
}