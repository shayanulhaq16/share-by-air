import { supabase } from "../credentials";
import Sidebar from "./Sidebar";
import { FaFile, FaPlus, FaDownload } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "../styles/Home.css";
import "../styles/FileHome.css";
import { useState } from "react";

function FileHome() {

    const [files, setFiles] = useState([]);

    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const addfile = (e) => {

        const selectedFiles = Array.from(e.target?.files || e);

        addFilesInSupabase(selectedFiles)

        setFiles((prev) => [...prev, ...selectedFiles.filter(item => {
            if ((item.size / (1024 * 1024) <= 10)) {
                return true;
            } else {
                alert(`Your file (${item.name}) exceeds the 10 MB limit.`)
                return false;
            }
        })
        ]);


        if (e.target?.files) {
            e.target.value = "";
        }
    };

    const addFilesInSupabase = async (newFiles) => {


        for (const file of newFiles) {
            const filePath = `${Date.now()}-${file.name}`;

            const { } = await supabase.storage
                .from('files')
                .upload(filePath, file)

            
            const { error } = await supabase.from("files").insert({
                name: file.name,
                size: file.size,
                file_path: filePath
            });

            if (error) {
                alert(error.message);
                continue
            }
        }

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
                        <div className="file-content">
                            <div className="files-grid">

                                {files.map((item, index) => (
                                    <div key={index} className="file-box">
                                        <FaFile className="file-icon" />
                                        <p>{item?.name}</p>
                                        <span>
                                            {(item?.size / (1024 * 1024)).toFixed(2)} MB
                                        </span>
                                    </div>
                                ))}

                                {/* UPLOAD AREA */}
                                <label
                                    htmlFor="file-upload"
                                    className={`file-drop-area ${isDraggingOver && "dragging"}`}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                    }}
                                    onDragEnter={(e) => {
                                        e.preventDefault();
                                        setIsDraggingOver(true);
                                    }}
                                    onDragLeave={(e) => {
                                        e.preventDefault();
                                        setIsDraggingOver(false);
                                    }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setIsDraggingOver(false);
                                        addfile(e.dataTransfer.files)
                                    }}
                                >

                                    {files.length === 0 ? (
                                        <>
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M12 16V4" />
                                                <path d="M7 9l5-5 5 5" />
                                                <path d="M4 16v4h16v-4" />
                                            </svg>

                                            <p>Drag & Drop your files (10 MB allowed) here</p>
                                            <span>or</span>

                                            <span className="browse-files">
                                                Browse Files
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <FaPlus />
                                            <p>More Files</p>
                                            <div className="upto-mb">(up to 10 MB)</div>
                                        </>
                                    )}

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
                    </div>

                </main>

            </div>

        </div >
    );
}

export default FileHome;




// file 10 mb validation