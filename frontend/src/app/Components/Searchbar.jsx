export default function Searchbar() {
return (
    <div className="max-w-5xl mx-auto mt-10">
    <div className="flex overflow-hidden rounded-2xl shadow-lg bg-white">
        
        
        <div className="flex-1 px-8 py-6 border-r">
        <input
            type="text"
            placeholder="Job Title or Company"
            className="w-full outline-none text-lg text-gray-600"
        />
        </div>

    
        <div className="flex-1 px-8 py-6 border-r">
        <select className="w-full outline-none text-lg text-gray-600 bg-transparent">
            <option>Select Location</option>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Bangalore</option>
        </select>
        </div>

    
        <div className="flex-1 px-8 py-6 border-r">
        <select className="w-full outline-none text-lg text-gray-600 bg-transparent">
            <option>Select Category</option>
            <option>Web Developer</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
        </select>
        </div>

        
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-10 flex items-center gap-3 text-xl font-semibold">
        <span>🔍</span>
        Search Job
        </button>
    </div>
    </div>
  );
}