import React, {useState, useRef} from "react";

function Vigenere() {
    const[text, setText] = useState("Result here");
    const textVal = useRef();
    const inputVal = useRef();

    const encryt_decrypt = (param) => {
        if(textVal.current.value === "" || inputVal.current.value ==="") {
            setText("Please fill in the inputs");
            return;
        }
        //get info from inputs:
        const plainText = textVal.current.value;
        const keyText = inputVal.current.value;

        //filter inputs and from letters to numbers:
        const fiterdPlainText = plainText.toUpperCase().split("").filter(i => /[A-Z]/.test(i)).map(i => i.charCodeAt());
        const filterdKeyText = keyText.toUpperCase().split("").filter(i => /[A-Z]/.test(i)).map(i => i.charCodeAt());

        let result = [];

        for(let i = 0; i < fiterdPlainText.length; i++) {
            let t = fiterdPlainText[i] - 65;
            let k = filterdKeyText[i % filterdKeyText.length] - 65;

            if(param === "encrypt") {
                result.push(((t + k) % 26) + 65);
            } else {
                result.push(((t - k + 26) % 26) + 65);
            }
        }

        let finalText = result.map(i => String.fromCharCode(i)).join('');
        setText(finalText);

    }

    const reset = () => {
        textVal.current.value = "";
        inputVal.current.value = "";
        setText("Result here");
    }
    return(
        <div>
            <h1>Vigenere Cipher</h1>
            <label htmlFor="key">
                <span>Enter your key: </span>
                <input name="key" ref={inputVal} type="text" placeholder="must be letters"/>
            </label>
            <textarea minLength={1} maxLength={500} ref={textVal} placeholder="enter your text here"></textarea>

            <div className="btn">
                <button onClick={() => encryt_decrypt("encrypt")}>Encrypt</button>
                <button onClick={() => encryt_decrypt("decrypt")}>Decrypt</button>
                <button onClick={reset}>Reset</button>
            </div>
            <p>{text}</p>
        </div>
    )
}

export default Vigenere;