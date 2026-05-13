import React from 'react';

export default function Projects() {
    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>My Projects</h1>

            <div style={styles.card}>
                <h2 style={styles.sectionHeader}>tutorThread</h2>
                <div style={styles.starSection}>
                    <p><strong>Situation:</strong> High school teachers and students needed a dedicated, Canvas-style educational platform that incorporated AI assistance.</p>
                    <p><strong>Task:</strong> As part of a collaborative SCRUM team, I was tasked with developing the LLM and general linking between components.</p>
                    <p><strong>Action:</strong> I took on a development role for the LLM. By using RAG systems, I worked with the processing of documents and prompt to help create more context for the LLM to output better responses. </p>
                    <p><strong>Result:</strong> We successfully reached a milestone where core features are fully functional. We have delivered live demos and presented completed work iterations to product owners, with active development continuing.</p>
                    <p>View our demo below to see how the product works!</p>
                </div>
                <video width="100%" controls style={styles.media}>
                    <source src="/RunningAPPDemoP1.mp4" type="video/mp4" />
                </video>
            </div>

            <div style={styles.card}>
                <h2 style={styles.sectionHeader}>Professional Portfolio Project</h2>
                <div style={styles.starSection}>
                    <p><strong>Situation:</strong> I needed a way to professionally portray myself and demonstrate my technical abilities to future employers.</p>
                    <p><strong>Task:</strong> Design and build a fully custom, interactive web portfolio from scratch without relying on restrictive template builders like Google Sites.</p>
                    <p><strong>Action:</strong> Although web development is not my target specialization, I created a website using React to showcase an understanding of development knowledge.</p>
                    <p><strong>Result:</strong> Deployed personalized web presence that successfully highlights my resume, projects, and contact information while highlighting my ability to implement front-end frameworks.</p>
                    <p>Explore this website to see the work I've done!</p>
                </div>
            </div>

            <div style={styles.card}>
                <h2 style={styles.sectionHeader}>Hunt The Wumpus C++ Console Game</h2>

                <div style={styles.starSection}>
                    <p><strong>Situation:</strong> As part of a class project, I needed to practically demonstrate a strong grasp of Object-Oriented Programming and pointer logic.</p>
                    <p><strong>Task:</strong> Recreate the classic Hunt the Wumpus console game using C++, with my own twist to the story of the game.</p>
                    <p><strong>Action:</strong> Created the game using OOP principles by utilizing inheritance and encapsulation to handle game states. Handled map generation, player movement, and hazard detection by using pointer manipulation.</p>
                    <p><strong>Result:</strong> Delivered a playable console application that successfully demonstrated structured program design.</p>
                    <p> Read through a screenshot below that highlight game logic, shows map generation, and my own creative spin on the project! </p>
                </div>

                <div >
                    <img
                        src="/wumpus-screenshot.png"
                        alt="Hunt the Wumpus Gameplay"
                        style={styles.media}
                        width="100%"
                    />
                </div>
            </div>
        </div>
    );
}

const styles = {
    card: { border: '1px solid #ccc', borderRadius: '8px', padding: '20px', marginBottom: '20px'},
    media: { display: 'block', borderRadius: '8px' },
    starSection: { lineHeight: '1.6', fontSize: '1.05rem', color: '#333' },
    sectionHeader: {
        color: '#4A5D6A', /* Matches your Slate Blue navbar! */
        fontSize: '1.8rem',
        fontWeight: 'bold',
        marginBottom: '15px',
        borderBottom: '2px solid #eaeaea', /* Optional: Adds a clean underline */
        paddingBottom: '8px'
    },
};