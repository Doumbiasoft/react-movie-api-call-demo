import { Search } from "lucide-react";
import { useState } from "react";
interface Props {
  moviesearch: (searchterm: string) => void;
}
const Form: React.FC<Props> = (props) => {
  const [formData, setFormData] = useState({
    searchterm: "",
  });

  const handleChange = (event: any) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    props.moviesearch(formData.searchterm);
  };

  return (
    <div className="relative mb-5 w-full">
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 z-10" />
      <form onSubmit={handleSubmit} className="flex flex-row gap-2">
        <input
          placeholder="Search"
          type="search"
          className="w-full pl-10 pr-4 py-3 text-base border border-light border-gray-300 bg-opacity-90 text-gray-800 rounded-full focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-300"
          name="searchterm"
          onChange={handleChange}
          value={formData.searchterm}
        />
        <input
          type="submit"
          value="Submit"
          className="btn rounded-full bg-blue-950 text-white hover:bg-gray-900 cursor-pointer w-1/5 p-2"
        />
      </form>
    </div>
  );
};

export default Form;
