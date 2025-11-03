import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import './App.css'

function App() {
  const postFn = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );
    return response.data;
  };

  const { isPending, error, data } = useQuery({
    queryKey: ["postData"],
    queryFn: postFn,
  });

  if (isPending) return "Loading...";

  console.log(error);

  return (
    <div className="App">
      {data?.map((item) => (
        <h2 key={item.id}>{item.title}</h2>
      ))}
    </div>
  );
}

export default App;
