import React, { useEffect, useState, useCallback, useRef } from "react";
import "./PasswordGenerator.css";

export default function PasswordGenerator() {
  const [length, setLength] = useState(1);
  const [pwdNumber, setpwdNumber] = useState(false);
  const [pwdCharacter, setpwdCharacter] = useState(false);
  const [pwd, setPwd] = useState("");
  const pwdRef = useRef(null);

  const handleChange = (e) => {
    setLength(e.target.value);
  };

  const handleCharacter = (e) => {
    setpwdCharacter((prev) => !prev);
  };

  const handleNumber = (e) => {
    setpwdNumber((prev) => !prev);
  };

  const handleCopy = useCallback(() => {
    pwdRef.current?.select();
    window.navigator.clipboard.writeText(pwd);
  }, [pwd]);

  const handleGenerator = useCallback((length, characters) => {
    let result = "";
    for (var i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length),
      );
    }
    return result;
  }, []);

  const passwordGenerator = useCallback(
    (pwdCharacter, pwdNumber, length) => {
      const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const num = "0123456789";
      let characters = "";
      let result = "";
      if (pwdCharacter) characters += letters;
      if (pwdNumber) characters += num;
      setPwd(handleGenerator(length, characters));
    },
    [handleGenerator],
  );

  useEffect(() => {
    passwordGenerator(pwdCharacter, pwdNumber, length);
  }, [pwdCharacter, pwdNumber, length, passwordGenerator]);

  return (
    <div className=" bg-gray-700 rounded-xl w-lg mx-auto mt-10 pt-3 pb-3">
      <h2 className="text-2xl text-cyan-600 text-center">Password Generator</h2>
      <div className="p-5 flex items-stretch h-20">
        <input
          ref={pwdRef}
          type="text"
          value={pwd}
          name="passwordGenerator"
          id="passwordGenerator"
          className="bg-white w-sm text-amber-700 rounded-l-lg focus:outline-hidden px-2"
          onChange={(e) => {}}
        />
        <button
          type="button"
          className="bg-blue-500 text-amber-50 px-4 rounded-r-lg w-20"
          onClick={handleCopy}
        >
          copy
        </button>
      </div>
      <div className="text-amber-400 flex items-center px-7">
        <input
          type="range"
          min="1"
          max="100"
          value={length}
          onChange={handleChange}
          className="slider"
          id="passwordRange"
        />
        <label htmlFor="passwordRange" className="ml-2 mr-3">
          Length({length})
        </label>
        <input
          type="checkbox"
          name="checkboxNumber"
          id="checkboxNumber"
          className="mr-1"
          onChange={handleNumber}
        />
        <label htmlFor="checkboxNumber" className="mr-2">
          Numbers
        </label>
        <input
          type="checkbox"
          name="checkboxCharacter"
          id="checkboxCharacter"
          className="mr-1"
          onChange={handleCharacter}
        />
        <label htmlFor="checkboxCharacter">Characters</label>
      </div>
    </div>
  );
}
