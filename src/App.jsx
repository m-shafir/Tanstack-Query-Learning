import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function App() {
  const [id, setId] = useState(1);
  const { data, isPending, refetch, error } = useQuery({
    queryKey: ["todos", id],
    queryFn: () => getTodos(id),
  });

  // each click query id changes then refetching based od that id , so need to add id as like dependency inside queryKey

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
      <button
        onClick={() => setId((prev) => prev + 1)}
        style={{ display: "block", margin: ".8rem auto" }}
      >
        Increment ID
      </button>
    </>
  );
}

const getTodos = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${id}`
  );

  return await response.json();
};

export default App;
