
import "../styles/HowItWorks.css";

function HowItWorks() {
    return (
        <section className="how-it-works">

            <div className="how-container">

                <div className="how-heading">
                    <h2>How it works</h2>

                    <p>
                        AirForShare (AFS) is easy solution to share files,
                        <br />
                        text and links within the same Wi-Fi Network.
                    </p>
                </div>

                <div className="how-steps">

                    <div className="how-step">
                        <span className="step-number">1.</span>

                        <p>
                            Connect all your devices
                            <br />
                            to the <strong>same Wi-Fi</strong>
                            <br />
                            network
                        </p>
                    </div>

                    <div className="how-step">
                        <span className="step-number">2.</span>

                        <p>
                            <strong>Upload</strong> to AirForShare
                            <br />
                            anything you want
                        </p>
                    </div>

                    <div className="how-step">
                        <span className="step-number">3.</span>

                        <p>
                            View and manage from
                            <br />
                            <strong>any devices *</strong>
                        </p>
                    </div>

                </div>

                <div className="how-note">
                    * your content is automatically deleted
                    <br />
                    after 1 hour since last access
                </div>

            </div>

        </section>
    );
}

export default HowItWorks;
