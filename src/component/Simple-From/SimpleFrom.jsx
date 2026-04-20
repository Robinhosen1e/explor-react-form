import React from 'react';

const SimpleFrom = () => {

    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log('from Submitted');
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Enter Name'/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleFrom;