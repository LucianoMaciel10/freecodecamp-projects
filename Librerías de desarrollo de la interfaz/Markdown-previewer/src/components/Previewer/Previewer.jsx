/* eslint-disable react/prop-types */
import ReactMarkdown from "react-markdown";
import "../Previewer/Previewer.css";
import remarkGfm from "remark-gfm";

function Previewer({ markdown }) {
  return (
    <div className="preview-container">
      <div id="preview-bar" className="py-2 ps-3 fw-bold">
        Previewer
      </div>
      <div id="preview" className="text-white p-3 pt-4">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}

export default Previewer;
