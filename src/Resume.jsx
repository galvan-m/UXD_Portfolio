import React from 'react';

export default function Resume() {
    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2>My Resume</h2>


            <a href="/resume.pdf" download="galvan_Resume.pdf">
                <button style={{ padding: '10px 20px', fontSize: '16px', marginBottom: '20px', cursor: 'pointer' }}>
                    Download Resume
                </button>
            </a>

            {/* This displays the PDF on the page */}
            <div style={{ height: '800px', border: '1px solid #ccc' }}>
                <iframe
                    src="/resume.pdf"
                    width="100%"
                    height="100%"
                    title="Resume"
                ></iframe>
            </div>
        </div>
    );
}