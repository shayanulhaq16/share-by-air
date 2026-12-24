import { useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Feedback.css";

function Feedback() {


    const [email, setEmail] = useState("");
    const [feedbackText, setFeedbackText] = useState("")

    const [loading, setLoading] = useState(false);

    const feedbackSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await emailjs.send(
                "service_w1c7zkl",
                "template_4sc91kh",
                {
                    user_email: email,
                    feedback: feedbackText
                },
                {
                    publicKey: "Apu0ygq_thUpW-Yia"
                }
            );

            console.log("Feedback sent successfully!");

            await emailjs.send(
                "service_w1c7zkl",
                "template_kau5xfk",
                {
                    user_email: email
                },
                {
                    publicKey: "Apu0ygq_thUpW-Yia"
                }
            );

        } catch (error) {
            console.log(error);
        } finally {
            setEmail("");
            setFeedbackText("");
            setLoading(false);
        }
    };


    return (
        <section className="feedback-section">

            <div className="feedback-container">

                <h2>Share your experience</h2>

                <form onSubmit={feedbackSubmit}>

                    <div className="feedback-group">
                        <label htmlFor="email">EMAIL</label>

                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="feedback-group">
                        <label htmlFor="feedback">FEEDBACK</label>

                        <textarea
                            id="feedback"
                            placeholder="Type here"
                            required
                            value={feedbackText}
                            onChange={(e) => setFeedbackText(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="feedback-button"
                        style={{
                            backgroundColor: loading && "#FFFFFF",
                            color: loading && "#A9572B"
                        }}
                    >
                        {loading
                            ?
                            "Sending..."
                            :
                            "Send Feedback"}
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Feedback;