import React from "react";

function Button(props) {
    const{title, onClick, color} = props;

    return (
        <button onClick={onClick}>
            {title||"button"}
        </button>
    );
}

export default Button;