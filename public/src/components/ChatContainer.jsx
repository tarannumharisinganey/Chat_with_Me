import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import ChatInput from "./ChatInput";
import Logout from "./Logout";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { sendMessageRoute, recieveMessageRoute } from "../utils/APIRoutes";

export default function ChatContainer({ currentChat, socket }) {
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef();
  const [arrivalMessage, setArrivalMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    async function fetchMessages() {
      try {
        const data = await JSON.parse(
          localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
        );
        const response = await axios.post(recieveMessageRoute, {
          from: data._id,
          to: currentChat?._id,
        });
        if (isMounted) {
          // Normalize message format
          const normalizedMessages = response.data.map(msg => {
            if (typeof msg.message === 'string') {
              return { ...msg, message: { type: "text", content: msg.message } };
            }
            return msg;
          });
          setMessages(normalizedMessages);
        }
      } catch (err) {
        if (isMounted) setMessages([]);
      }
    }
    
    if (currentChat) fetchMessages();
    
    return () => {
      isMounted = false;
    };
  }, [currentChat]);

  const handleSendMsg = async (msg) => {
    try {
      const data = await JSON.parse(
        localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
      );
      
      socket.current.emit("send-msg", {
        to: currentChat._id,
        from: data._id,
        msg,
      });
      
      await axios.post(sendMessageRoute, {
        from: data._id,
        to: currentChat._id,
        message: msg,
      });

      setMessages(prev => [...prev, { fromSelf: true, message: msg }]);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  useEffect(() => {
    const socketInstance = socket.current;
    const handleMsgReceive = (msg) => {
      setArrivalMessage({ fromSelf: false, message: msg });
    };

    if (socketInstance) {
      socketInstance.on("msg-recieve", handleMsgReceive);
    }

    return () => {
      if (socketInstance) {
        socketInstance.off("msg-recieve", handleMsgReceive);
      }
    };
  }, [socket]);

  useEffect(() => {
    if (arrivalMessage) {
      setMessages(prev => [...prev, arrivalMessage]);
    }
  }, [arrivalMessage]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!currentChat) {
    return (
      <div style={{ color: "white", textAlign: "center", marginTop: "2rem" }}>
        Select a chat to start messaging
      </div>
    );
  }

  return (
    <Container>
      <div className="chat-header">
        <div className="user-details">
          <div className="avatar">
            <img
              src={
                currentChat.avatarImage
                  ? `data:image/svg+xml;base64,${currentChat.avatarImage}`
                  : ""
              }
              alt=""
            />
          </div>
          <div className="username">
            <h3>{currentChat.username || "Unknown"}</h3>
          </div>
        </div>
        <Logout />
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div ref={scrollRef} key={uuidv4()}>
            <div className={`message ${message.fromSelf ? "sended" : "recieved"}`}>
              <div className="content">
                {message.message?.type === "image" ? (
                  <img
                    src={message.message.content}
                    alt="sent"
                    style={{
                      maxWidth: "400px",
                      maxHeight: "350px",
                      borderRadius: "1rem",
                      border: "1px solid #4e0eff",
                    }}
                  />
                ) : (
                  <p>{message.message?.content}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <ChatInput handleSendMsg={handleSendMsg} />
    </Container>
  );
}


const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 80% 10%;
  gap: 0.1rem;
  overflow: hidden;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    grid-template-rows: 15% 70% 15%;
  }
  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 2rem;
    .user-details {
      display: flex;
      align-items: center;
      gap: 1rem;
      .avatar {
        img {
          height: 3rem;
        }
      }
      .username {
        h3 {
          color: white;
        }
      }
    }
  }
  .chat-messages {
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow: auto;
    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        background-color: #ffffff39;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }
    .message {
      display: flex;
      align-items: center;
      .content {
        max-width: 40%;
        overflow-wrap: break-word;
        padding: 1rem;
        font-size: 1.1rem;
        border-radius: 1rem;
        color: #d1d1d1;
        @media screen and (min-width: 720px) and (max-width: 1080px) {
          max-width: 70%;
        }
      }
    }
    .sended {
      justify-content: flex-end;
      .content {
        background-color: #4f04ff21;
      }
    }
      .recieved {
      justify-content: flex-start;
      .content {
        background-color: #9900ff20;
      }
    }
  }
`;