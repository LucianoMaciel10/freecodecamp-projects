/* eslint-disable react/prop-types */
import '../Editor/Editor.css'

function Editor({markdown, setMarkdown, handleKeyDown}) {

  return (
		<div className='editor-container'>
			<div id='editor-bar' className='py-2 ps-3 fw-bold'>
        Editor
      </div>
			<textarea 
				value={markdown}
        onKeyDown={handleKeyDown}
        onChange={(e) => setMarkdown(e.target.value)} 
				id="editor" 
				className="bg-light w-100">
			</textarea>
		</div>
	)
}

export default Editor