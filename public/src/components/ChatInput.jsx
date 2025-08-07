import React, { useState, useRef } from "react";
import { BsEmojiSmileFill } from "react-icons/bs";
import { IoMdSend } from "react-icons/io";
import { MdPhoto } from "react-icons/md";
import styled from "styled-components";
import Picker from "emoji-picker-react";

export default function ChatInput({ handleSendMsg }) {
  const [msg, setMsg] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef(null);

  const handleEmojiPickerhideShow = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiClick = (event, emojiObject) => {
    setMsg((prev) => prev + emojiObject.emoji);
  };

  const sendChat = (event) => {
    event.preventDefault();
    if (msg.length > 0) {
      handleSendMsg({ type: "text", content: msg });
      setMsg("");
    }
  };

  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handleSendMsg({ type: "image", content: reader.result });
    };
    reader.readAsDataURL(file);
    event.target.value = null;
  };

  return (
    <Container>
      <form className="input-container" onSubmit={sendChat}>
        <div className="input-icons">
          <span className="icon emoji">
            <BsEmojiSmileFill onClick={handleEmojiPickerhideShow} />
            {showEmojiPicker && (
              <div className="emoji-picker">
                <Picker onEmojiClick={handleEmojiClick} />
              </div>
            )}
          </span>
          <span className="icon photo" onClick={handlePhotoClick}>
            <MdPhoto />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </span>
        </div>
        <input
          type="text"
          placeholder="type your message here"
          onChange={(e) => setMsg(e.target.value)}
          value={msg}
        />
        <button type="submit">
          <IoMdSend />
        </button>
      </form>
    </Container>
  );
}

const Container = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 100%;
  background-color: #080420;
  padding: 0 2rem;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    padding: 0 1rem;
    gap: 1rem;
  }
  .input-container {
    width: 1800px;
    border-radius: 2rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    background-color: #ffffff34;
    position: relative;
    input[type="text"] {
      width: 100%;
      border:none;
      height: 70px;
      background-color: transparent;
      color: white;
      border: none;
      padding-left: 3.5rem;
      font-size: 1.2rem;
      &::selection {
        background-color: #9a86f3;
      }
      &:focus {
        outline: none;
      }
    }
    .input-icons {
      position: absolute;
      right: 9rem;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      gap: 0.7rem;
      .icon {
        display: flex;
        align-items: center;
        cursor: pointer;
        svg {
          font-size: 1.5rem;
        }
      }
      .emoji svg {
        color: #ffff00c8;
      }
      .photo svg {
        color: #4e0eff;
      }
      .emoji-picker {
        position: absolute;
        top: -350px;
        left: 0;
        z-index: 10;
        background-color: #080420;
        box-shadow: 0 5px 10px #9a86f3;
        border-color: #9a86f3;
      }
    }
    button {
      padding: 0.3rem 2rem;
      border-radius: 2rem;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #9a86f3;
      border: none;
      margin-left: 0.5rem;
      @media screen and (min-width: 720px) and (max-width: 1080px) {
        padding: 0.3rem 1rem;
        svg {
          font-size: 1rem;
        }
      }
      svg {
        font-size: 2rem;
        color: white;
      }
    }
  }
`;