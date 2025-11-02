import { useQuery } from "@tanstack/react-query";

function App() {
  const { data, isPending, refetch, error } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (error) return <h1>error.message</h1>;

  return (
    <>
      <h1 style={{ textAlign: "center", margin: "2.5rem 0" }}>
        Tanstack Query
      </h1>
      <p style={{ textAlign: "center" }}>
        {isPending ? "Loading....." : JSON.stringify(data.slice(0, 1))}
      </p>

      <button onClick={refetch} style={{ display: "block", margin: "0 auto" }}>
        Refetch Data Again
      </button>
    </>
  );
}

const getTodos = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await fetch("https://jsonplaceholder.typicode.com/todos");

  return await response.json();
};

export default App;
