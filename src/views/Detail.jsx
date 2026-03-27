import { useLoaderData } from "react-router";

export default function Detail() {
  const post = useLoaderData();
  console.log(post);
  

  return (
    <>
      <h1 className="text-center my-4">Dettagli Post</h1>
        <div className="container">
            <div className="card mb-3">
                <div className="card-body">
                    <h5 className="card-title">{post.title}</h5>
                    <p className="card-text">{post.body}</p>
                </div>
            </div>
        </div>
    </>
  );
}
