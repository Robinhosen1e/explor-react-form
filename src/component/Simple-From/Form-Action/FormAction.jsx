import React from 'react';

const FormAction = () => {

    const handleFormAction = (e) =>{
        console.log(e.get('name'));
    }
    return (
        <div>
            <form action={handleFormAction}>
                <input type="text" name="name" placeholder='Name' id="" />
                <br />
                <input type="email" name="email" id="" placeholder='Email' />
                <br />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default FormAction;