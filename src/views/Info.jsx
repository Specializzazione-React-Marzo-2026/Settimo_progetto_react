import { useLoaderData } from "react-router";
import { Link } from "react-router";
import routes from "../router/routes";

export default function Info() {
  const posts = useLoaderData();

  return (
    <>
      <h1 className="text-center my-4">I Nostri Post</h1>
      <div className="container">
        <div className="row">
          {posts.map((post) => (
            <div className="col-4" key={post.id}>
              <div className="card mb-3">
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  
                  <Link to={routes.info + "/" + post.id }>
                    Dettagli
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
