import React, { useState } from "react";
import SignupEmail from "../SignupEmail";
import { Col, Row, Button, Divider } from "antd";
import styled from "styled-components";
import ContactNow from "../ContactNow";
import { useStateValue } from "../../../context/GlobalContextProvider";
const Title = styled.div`
  font-size: 20pt;
  font-family: "Montserrat";
  font-weight: 600;
  text-align: center;
`;
const Des = styled.div`
  font-size: 10pt;
  font-family: "Montserrat";
  font-weight: 400;
  text-align: center;
`;
const CalButton = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat";
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;
const Thankyou = ({ calcType }) => {
  const [isModal, setIsModal] = useState(false);
  const [{name,email,phone},dispatch] = useStateValue()
  return (
    <Row justify="center" align="middle" style={{ marginTop: "2rem" }}>
      <Col span={20}>
        <Title>Thank you for your order!</Title>
        <Des>
          Please note a CDL representative will be reaching out to you shortly.
          <br />
          For more questions contact us
        </Des>
        <Row justify="center">
          <CalButton
            size="large"
            htmlType="button"
            style={{
              width: "70%",
              marginBlock: "1rem",
            }}
            onClick={() => setIsModal(true)}
          >
            CONTACT NOW
          </CalButton>
        </Row>
        <Divider />
        <SignupEmail />
      </Col>
      <ContactNow
        setIsModal={setIsModal}
        isModal={isModal}
        calcType={calcType}
        Phone={phone}
        Name={name}
        Email={email}
      />
    </Row>
  );
};

export default Thankyou;
