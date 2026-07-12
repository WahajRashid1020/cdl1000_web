import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { BsFillChatLeftTextFill, BsFillSendFill } from "react-icons/bs";
import { GrFormClose } from "react-icons/gr";
import { motion, AnimatePresence } from "framer-motion";
const ChatButtonContainer = styled.div`
  position: fixed;
  border-radius: 20%;
  padding: 10px 10px 2px 10px;
  background-color: #000;
  right: 25px;
  bottom: 20px;
  z-index: 100;
  cursor: pointer;
`;
const ChatContainer = styled(motion.div)`
  position: fixed;
  border-radius: 2%;
  background-color: #fff;
  width: 350px;
  /* height: 80%; */
  right: 25px;
  bottom: 80px;
  z-index: 100;
  border: 1px solid #ccc;
  box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
  @media screen and (max-width: 400px) {
    width: 300px;
  }
`;
const ChatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: #eee;
  border-bottom: 1px solid #ccc;
  border-radius: 5px 5px 0 0;
`;
const CloseBtn = styled.div`
  font-size: 24px;
  cursor: pointer;
`;
const ChatBody = styled.div`
  padding: 10px;
  overflow-y: auto;
  height: 65vh;
`;
const ChatFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-top: 1px solid #ccc;
  border-radius: 0 0 5px 5px;
  input {
    width: 100%;
    padding: 5px;
    border: none;
    border-radius: 3px;
    outline: none;
  }
  .sendIcon {
    color: #ccc;
    font-size: 30px;
    cursor: pointer;
  }
  .sendIcon:hover {
    color: #fa4415;
  }
`;
const ChatMsgReceived = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  margin: 10px;
  .chat-message-text {
    background-color: #f1f1f1;
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    border-top-left-radius: 0;
    color: #444;
    font-family: "Montserrat";
    max-width: 80%;
  }
  &:last-child {
    .chat-message-text {
      margin-bottom: 0px;
    }
  }
  &:not(:last-child) {
    .chat-message-text {
      margin-bottom: 5px;
    }
  }
`;
const ChatMsgSent = styled(motion.div)`
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  margin: 10px;
  .chat-message-text {
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    border-top-right-radius: 0;
    background-color: #fa4415;
    color: #fff;
    font-family: "Montserrat";
    max-width: 80%;
  }
  &:last-child {
    .chat-message-text {
      margin-bottom: 0px;
    }
  }
  &:not(:last-child) {
    .chat-message-text {
      margin-bottom: 5px;
    }
  }
`;
const ChatLayout = (props) => {
  const messagesEndRef = useRef(null);
  const [isToggle, setToggle] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: `Hi! I'm Ruby, your Virtual Assistant. I can help you with`,
      options: [
        "Finding the status on your container",
        "Find port or delivery appointment for you container",
        "Getting you quotation data for your loads",
        "Any general inquiry related to the company",
        "Or we can just chat and discuss the weather",
      ],
      sender: "bot",
    },
  ]);
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.addEventListener("DOMNodeInserted", (event) => {
        const { currentTarget: target } = event;
        target.scroll({ top: target.scrollHeight, behavior: "smooth" });
      });
    }
  }, [messages]);

  const handleMessageSend = (event) => {
    event.preventDefault();
    const input = event.target.elements.message;
    const message = input.value.trim();
    console.log(message);
    if (message !== "") {
      setMessages([...messages, { text: message, sender: "user" }]);
      input.value = "";
      setTimeout(() => {
        getBotResponse(message);
      }, 500);
    }
  };

  const getBotResponse = (message) => {
    const response = "How can I assist you today?";
    setMessages([
      ...messages,
      { text: message, sender: "user" },
      { text: response, sender: "bot" },
    ]);
  };

  console.log(messages);
  return (
    <div style={{ position: "relative" }}>
      <ChatButtonContainer onClick={() => setToggle(!isToggle)}>
        <BsFillChatLeftTextFill
          size={34}
          color="#fff"
          style={{ marginBottom: 0 }}
        />
      </ChatButtonContainer>
      <AnimatePresence>
        {isToggle ? (
          <ChatContainer
            initial={{ opacity: 0, scale: 0.8, x: "15%", y: "20%" }}
            animate={{ opacity: 1, scale: 1, x: "0%", y: "0%" }}
            exit={{ opacity: 0, scale: 0.8, x: "15%", y: "20%" }}
            transition={{ duration: 0.4 }}
          >
            <ChatHeader>
              <h2
                style={{
                  marginBottom: 0,
                  fontFamily: "Montserrat",
                  fontWeight: 600,
                }}
              >
                RUBY
              </h2>
              <CloseBtn onClick={() => setToggle(!isToggle)}>
                <GrFormClose />
              </CloseBtn>
            </ChatHeader>
            <ChatBody ref={messagesEndRef}>
              {messages?.map((item, i) =>
                item.sender === "user" ? (
                  <ChatMsgSent
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.4 }}
                    key={i}
                  >
                    <div className="chat-message-text">{item.text}</div>
                  </ChatMsgSent>
                ) : (
                  <ChatMsgReceived
                    key={i}
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="chat-message-text">
                      {item.text}
                      <ol style={{paddingLeft:20}}>
                        {item.options?.map((it, index) => (
                          <li key={index}>{it}</li>
                        ))}
                      </ol>
                    </div>
                  </ChatMsgReceived>
                )
              )}
            </ChatBody>

            <form onSubmit={handleMessageSend}>
              <ChatFooter>
                <input
                  type="text"
                  name="message"
                  placeholder="Type your message here..."
                />
                <button
                  type="submit"
                  style={{
                    border: "none",
                    padding: 0,
                    margin: 0,
                    background: "none",
                    lineHeight: "none",
                  }}
                >
                  <BsFillSendFill className="sendIcon" />
                </button>
              </ChatFooter>
            </form>
          </ChatContainer>
        ) : null}
      </AnimatePresence>
      {props.children}
    </div>
  );
};

export default ChatLayout;
