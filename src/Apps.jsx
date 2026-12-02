
import { useEffect, useState } from "react";

function DocumentViewer() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://githubamankumar.github.io/jadoo/index.txt")
      .then((response) => {
        if (!response.ok) {
          throw new Error("File load nahi hui");
        }
        return response.text();
      })
      .then((data) => setContent(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading document...</p>;

  return (
    <div className="document">
      <pre>{content}</pre>
    </div>
  );
}

export default DocumentViewer;
