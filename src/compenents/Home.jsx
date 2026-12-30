import { supabase } from "../credentials";
import { Report } from 'notiflix/build/notiflix-report-aio';
import Sidebar from "./Sidebar";
// HTML support enable
Report.init({ plainText: false, });
import "../styles/Home.css";
import { useState, useEffect } from "react";

function Home() {


    const [text, setText] = useState("");

    const [saveBtnLoading, setSaveBtnLoading] = useState(false);

    const [copyBtnShower, setCopyBtnShower] = useState(false);
    const [copyBtnText, setCopyBtnText] = useState("Copy")

    const [textId, setTextId] = useState(undefined);


    const insertText = async () => {

        setSaveBtnLoading(true)

        try {

            const { data, error } = await supabase
                .from('texts')
                .insert({ text: text, expires_at: new Date(Date.now() + 60 * 60 * 1000).toISOString() })
                .select("id")
                .single();

            if (error) {
                Report.failure(
                    'Error',
                    `${error?.message} <br/><br/>- ShareByAir`,
                    'Okay',
                );
                return;
                // returen ke bawajood finally chalta ha
            }

            setTextId(data.id); // jo bheja usi text ki Id store kara raha hu

            setCopyBtnShower(true);

        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareByAir`,
                'Okay',
            );
        }


    }

    const setTextOnTextArea = async () => {
        try {

            const { data, error } = await supabase
                .from('texts')
                .select()
                .eq("id", textId)

            if (error) {
                Report.failure(
                    'Error',
                    `${error?.message} <br/><br/>- ShareByAir`,
                    'Okay',
                );

                return;
                // returen ke bawajood finally chalta ha
            } else if (data.length === 0) {
                // ye tab chalay ga jab localstorage me id tu hu magar supabase se delete ho gayi
                setCopyBtnShower(false);
                setText("");
                setTextId(undefined);
                localStorage.removeItem("textId")
            }
            else {
                setText(data[0].text)
            }


        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareByAir`,
                'Okay',
            );
        } finally {

            setSaveBtnLoading(false)
        }
    }

    const copyText = async () => {

        setCopyBtnText("Copied")

        await navigator.clipboard.writeText(text); // ye JS ka built-in method ha jo copy ker raha ha

        setTimeout(() => { setCopyBtnText("Copy") }, 3000);
    }

    const clearText = async (id = textId) => {
        try {

            const { error } = await supabase
                .from('texts')
                .delete()
                .eq('id', id)

            if (error) {
                Report.failure(
                    'Error',
                    `${error?.message} <br/><br/>- ShareByAir`,
                    'Okay',
                );
                return;
            }

            setCopyBtnShower(false);
            setText("");
            setTextId(undefined);
            localStorage.removeItem("textId")

        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareByAir`,
                'Okay',
            );
        }
    }


    const updateText = async () => {

        if (!text.trim()) {
            clearText()
        } else {


            try {

                const { data, error } = await supabase
                    .from('texts')
                    .update({ text: text })
                    .eq('id', textId)
                    .select();

                if (error) {
                    Report.failure(
                        'Error',
                        `${error?.message} <br/><br/>- ShareByAir`,
                        'Okay',
                    );
                    return;
                    // returen ke bawajood finally chalta ha
                }
                if (!data || data.length === 0) {
                    Report.failure('Error', 'Text has been deleted and no permission to update', 'Okay');
                    setCopyBtnShower(false);
                    setText("");
                    setTextId(undefined);
                    localStorage.removeItem("textId")
                    return;
                }

                setCopyBtnShower(true);

            } catch (error) {
                Report.failure(
                    'Error',
                    `${error?.message || error} <br/><br/>- ShareByAir`,
                    'Okay',
                );
            }
        }
    }

    useEffect(() => {
        if (textId) {
            setTextOnTextArea();
            localStorage.setItem("textId", JSON.stringify(textId));
        }
    }, [textId]);

    useEffect(() => {

        let id = localStorage.getItem("textId");

        if (id) {
            id = JSON.parse(id);
            setTextId(id);
            setCopyBtnShower(true);
        }

    }, [])


    return (
        <div className="app">


            {/* Main Workspace */}
            <main className="workspace">

                {/* Sidebar */}
                <Sidebar />

                {/* Content */}
                <section className="content">

                    <h1>Text</h1>

                    <textarea
                        className="text-area"
                        placeholder="Type something..."
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                            setCopyBtnShower(false);
                        }}
                    />

                    {(text.trim() || textId)
                        &&
                        (<button
                            className="clear-button"
                            onClick={() => {
                                if (textId) {
                                    clearText()
                                } else {
                                    setText("");
                                }
                            }}
                        >
                            Clear
                        </button>)
                    }

                    {copyBtnShower
                        ?
                        <button
                            className="copy-button"
                            onClick={copyText}
                            style={{
                                backgroundColor: copyBtnText === "Copied" && "#FFFFFF",
                                color: copyBtnText === "Copied" && "#A9572B"
                            }}
                        >
                            {copyBtnText}
                        </button>
                        :
                        <button
                            className="save-button"
                            onClick={() => {
                                if (!textId) {
                                    insertText()
                                } else {
                                    updateText();
                                }
                            }}

                            disabled={(text.trim() === "" && !textId) || saveBtnLoading}
                        >
                            {saveBtnLoading ? "Saving..." : "Save"}
                        </button>}

                </section>
            </main>

        </div>
    );
}

export default Home;






// abhi page kay reload per dobara wahi text aye is liye textId ko localstorage me sav kara raha hu baad me ye wifi se connect hoye ga (or shayad dosri chezon ki bhi need paray hata ker wifi se connect kernay ki)
