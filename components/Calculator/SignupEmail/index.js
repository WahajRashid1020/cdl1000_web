import { Button, Input, Modal } from "antd";
import React, { useState } from "react";
import styled from "styled-components";
import apiRequest from "../../../common/apiRequest";

const Heading = styled.div`
  font-size: 12pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  text-align: left;
  margin-top: 0.75rem;
`;
const Description = styled.div`
  font-size: 10pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: left;
`;
const SignupEmail = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setLoading] = useState(false);
  const handleSignup = async () => {
    setLoading(true);
    const body = {
      email: email,
    };

    const result = await apiRequest(process.env.NEXT_PUBLIC_USER, {
      method: "post",
      url: "signup",
      data: body,
    });
    console.log(result);
    if (result.status === 201) {
      Modal.success({
        title: result.data.message,
        onOk: () => window.location.reload()
      });
      setLoading(false);
    } else {
      setLoading(false);
    }
    setLoading(false);
  };
  return (
    <div style={{ marginBottom: "2rem", marginTop: "2rem" }}>
      <Heading>Sign Up to Manage Quotes</Heading>
      <Description>Retain access to all your historical quotes</Description>
      <Input.Group compact>
        <Input
          style={{ width: "calc(100% - 84px)", height: 40 }}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button
          style={{ height: 40 }}
          type="primary"
          htmlType="button"
          disabled={isLoading}
          onClick={() => handleSignup()}
        >
          SIGN UP
        </Button>
      </Input.Group>
    </div>
  );
};

export default SignupEmail;
