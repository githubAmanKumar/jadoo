import { useEffect, useState } from "react";

function Apps() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://githubamankumar.github.io/jadoo/index.txt`)
      .then((res) => {
        if (!res.ok) throw new Error("File not found");
        return res.text();
      })
      .then(setContent)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading document...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12">
      <article className="mx-auto max-w-4xl min-h-screen bg-white p-8 md:p-12 shadow-lg">
        <pre className="whitespace-pre-wrap break-words font-sans text-gray-800 leading-7">
          {content}
        </pre>
      </article>
    </div>
  );
}

export default Apps;