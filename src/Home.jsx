/*import { useState } from 'react';

function Home() {
    const [showData, setShowData] = useState(false);

    return (
        <div style={{ marginTop: '20px' }}>
            <button onClick={() => setShowData(!showData)}>
                {showData ? 'Hide Info' : 'Show User Info'}
            </button>

            {showData && (
                <div style={{ marginTop: '10px' }}>
                    <h2>Name: Avinash patel</h2>
                    <h2>Reg No: 12321428</h2>
                    <h2>Roll No: 47</h2>
                </div>
            )}
        </div>
    );
}

export default Home;