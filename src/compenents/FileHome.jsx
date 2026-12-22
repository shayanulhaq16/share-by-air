import Sidebar from "./Sidebar";
import { FaFile, FaPlus, FaDownload } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "../styles/Home.css";
import "../styles/FileHome.css";
import { useState } from "react";

function FileHome() {

    const [files, setFiles] = useState([]);

    const addfile = (e) => {
        const selectedFile = Array.from(e.target.files);

        setFiles((prev) => [...prev, selectedFile])

        e.target.value = "";

        console.log(files);

    }

    return (
        <div className="app">

            <div className="workspace">

                {/* SIDEBAR */}
                <Sidebar />

                {/* MAIN CONTENT */}
                <main className="content">

                    <div>
                        <h1>File</h1>

                        {files.length !== 0 && (
                            <div>
                                <div className="allDownload">
                                    <FaDownload /> Download All
                                </div>

                                <div className="alldelete">
                                    <MdDelete /> Delete All
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="file-content">
                        <div className="files-grid">

                            {/* SELECTED FILE BOX */}
                            {files.map((item, index) =>
                                (<div key={index} className="file-box">
                                    <FaFile className="file-icon" />

                                    <p>{item[0]?.name}</p>
                                    <span>{(item[0]?.size / (1024 * 1024)).toFixed(2)} MB</span>
                                </div>)
                             )}

                            {/* MORE FILES INPUT */}
                            <label htmlFor="file-upload" className="file-drop-area">

                                <FaPlus />

                                <p>More Files</p>

                                <input
                                    type="file"
                                    id="file-upload"
                                    multiple
                                    hidden
                                    onChange={addfile}
                                />

                            </label>

                        </div>
                    </div>

                </main>

            </div>

        </div >
    );
}

export default FileHome;
