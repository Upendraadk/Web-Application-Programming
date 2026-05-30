import { useState } from "react";
import './password.css'
import showimg from './show.png'
import hideimg from './hide.png'
function PasswordToggler()
{
    const [showPassword, setShowPassword] = useState(false);
    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    return(
        <>
            <h1>Password Show/Hide Toggler</h1>
            <div>
                <input type={showPassword ? "text" : "password"} />
                <button
                    onClick={togglePassword}
                >
                    <img src={showPassword ? "hideimg" : "showimg"} alt="" />
                    {/* {showPassword ? "Hide" : "Show"} */}
                </button>
                <p>{showPassword ? "Password is Visible" : "Password is Hidden" }</p>
            </div>
        </>
    )
}
export default PasswordToggler;