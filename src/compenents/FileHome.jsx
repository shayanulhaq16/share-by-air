import { supabase } from "../credentials";
import Sidebar from "./Sidebar";
import { FaFile, FaPlus, FaDownload } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "../styles/Home.css";
import "../styles/FileHome.css";
import { useEffect, useState } from "react";

function FileHome() {

    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const [fileListOFSupabase, setFileListOFSupabase] = useState([]);

    const [fileFlag, setFileFlag] = useState(false);

    const addfile = (e) => {

        const selectedFiles = Array.from(e.target?.files || e);

        addFilesInSupabase(selectedFiles)

        if (e.target?.files) {
            e.target.value = "";
        }

    };

    const addFilesInSupabase = async (newFiles) => {

        for (const file of newFiles) {

            if ((file.size / (1024 * 1024) > 10)) {
                alert(`Your file (${file.name}) exceeds the 10 MB limit.`)
                return false;
            }

            const filePath = `${Date.now()}_${file.name}`;

            const { error } = await supabase.storage
                .from('files')
                .upload(filePath, file)

            if (error) {
                alert(error.message);
                continue
            }
        }

    }

    const getFilesFromSupabase = async () => {

        const { data, error } = await supabase.storage
            .from('files')
            .list()

        if (!error) {
            setFileListOFSupabase(data)
        } else {
            alert(error.message)
        }
        setFileFlag(!fileFlag)

    }

    const downloadFile = async (fileName) => {

        const { error, data: Blob } = await supabase.storage
            .from('files')
            .download(fileName)

        if (error) {

            console.log(error.message);

        } else {

            const url = window.URL.createObjectURL(Blob)
            const a = document.createElement('a');

            a.href = url;
            a.setAttribute("download", fileName.split("_").slice(1).join("_"));
            a.click();
            a.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url)
            }, 2000)

        }
    }

    const allFilesDownload = async () => {

        // is ko commit kerna ha
        if (confirm(`Do You want to download all file?`)) {

            const { error, data } = await supabase.storage
                .from('files')
                .list("")

            if (error) {

                console.log(error.message);

            } else {

                for (const file of data) {

                    const { error, data: Blob } = await supabase.storage
                        .from('files')
                        .download(file?.name)

                    if (error) {

                        console.log(error.message);

                    } else {

                        const url = window.URL.createObjectURL(Blob)
                        const a = document.createElement('a');

                        a.href = url;
                        a.setAttribute("download", file?.name?.split("_").slice(1).join("_"));
                        a.click();
                        a.remove();

                        setTimeout(() => {
                            URL.revokeObjectURL(url)
                        }, 2000)

                    }
                }


            }
        }
    }

    const deleteFile = async (fileName) => {

        if (confirm(`Do you want to detele this file ${fileName.split("_").slice(1).join("_")}?`)) {
            // jaha per click ho wahi per confim kholay ye baad me add kerna ha
            const { error } = await supabase
                .storage
                .from('files')
                .remove([`${fileName}`])

            if (error) {

                console.log(error.message);

            } else {
                setFileFlag(!fileFlag)

            }
        }
    }

    const allfileDelete = async () => {
        if (confirm(`Do you want to detele all file? `)) {

            const { error, data } = await supabase.storage
                .from('files')
                .list("")

            if (error) {

                console.log(error.message);

            } else {

                for (const file of data) {

                    const { error } = await supabase
                        .storage
                        .from('files')
                        .remove([`${file?.name}`])

                    if (error) {

                        console.log(error.message);

                    }
                }

                setFileFlag(!fileFlag)
            }
        }
    }


    useEffect(() => {
        getFilesFromSupabase();
    }, [fileFlag])

    return (
        <div className="app">

            <div className="workspace">

                {/* SIDEBAR */}
                <Sidebar />

                {/* MAIN CONTENT content ki hieght sahi kerni ha */}
                <main className="content">

                    <div>
                        <h1>File</h1>

                        {fileListOFSupabase.length !== 0 && (
                            <div>
                                <div onClick={allFilesDownload} className="allDownload">
                                    <FaDownload /> Download All
                                </div>

                                <div onClick={allfileDelete} className="alldelete">
                                    <MdDelete /> Delete All
                                </div>
                            </div>
                        )}
                    </div>


                    <div className="file-content">
                        <div className="files-grid">

                            {fileListOFSupabase.map((item, index) => (
                                <div
                                    key={index}
                                    className="file-box"
                                    onClick={() => {
                                        downloadFile(item?.name)
                                    }}
                                    onContextMenu={(e) => {
                                        e.preventDefault();
                                        deleteFile(item?.name)
                                    }}
                                >
                                    <FaFile className="file-icon" />
                                    <p>{item?.name?.split("_").slice(1).join("_")}</p>
                                    <span>
                                        {(item?.metadata?.size / (1024 * 1024)).toFixed(2)} MB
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

                                {fileListOFSupabase.length === 0 ? (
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


                </main>

            </div>

        </div >
    );
}

export default FileHome;







// timer behine because app band ho jaye tu bhi chalay

// all delete or download waghera ka "how it works" me batana ha


// try catch add kerna ha