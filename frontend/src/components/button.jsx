import React from "react";

// function Button(props) {
//     const{title, onClick} = props;

//     return (
//         <button onClick={onClick}>
//             {title||"button"}
//         </button>
//     );
// }
function Button({ title = "Button", onClick }) {
    return (
        <button
            className="px-4 py-2 mr-2 text-lg font-bold bg-[#00b4d8] border-2 border-white text-white rounded-xl hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-primary"
            onClick={onClick}
        >
            {title}
        </button>
    );
}
export default Button;

