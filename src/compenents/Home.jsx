import { supabase } from "../credentials";
import { Report } from 'notiflix/build/notiflix-report-aio';
import Sidebar from "./Sidebar";
// HTML support enable
Report.init({ plainText: false, });
import "../styles/Home.css";
import { useState, useEffect, useRef } from "react";

function Home() {


    const [text, setText] = useState("");

    const [saveBtnLoading, setSaveBtnLoading] = useState(false);

    const [copyBtnShower, setCopyBtnShower] = useState(false);
    const [copyBtnText, setCopyBtnText] = useState("Copy")

    const [textId, setTextId] = useState(undefined);

    const timer = useRef(undefined);

    const insertText = async () => {

        setSaveBtnLoading(true)

        try {

            const { data, error } = await supabase
                .from('texts')
                .insert({ text: text })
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

            const id = data.id; // kia pata baad me id delete ho jaye to safety (or sahi se pata kerna ha kay ye q lagaya ha)

            timer.current = setTimeout(() => {
                clearText(id);
            }, 3600000); // for one hour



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
            } else {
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
            clearTimeout(timer.current);


        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareByAir`,
                'Okay',
            );
        }
    }

    useEffect(() => {
        if (!copyBtnShower) {
            setText("");
            setTextId(undefined);
        }
    }, [copyBtnShower])

    useEffect(() => {
        if (textId) {
            setTextOnTextArea();
        }
    }, [textId]);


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
                        onChange={(e) => setText(e.target.value)}
                    />

                    {text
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
                            onClick={() => insertText()}
                            disabled={text.trim() === "" || saveBtnLoading}
                        >
                            {saveBtnLoading ? "Saving..." : "Save"}
                        </button>}

                </section>
            </main>

        </div>
    );
}

export default Home;

// copy ka kaam kerna ha after saved
// clear per function lagay ga or delete supabase
// side bar ko bhi alg alg karna ha
// 30 min ka timer bhi lagana ha
// I have to make a clear function

// timer behind chalay ga q kay agar user ne app band kerdi tu