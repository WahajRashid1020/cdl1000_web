import { Col, Row, Button } from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { useRouter } from "next/router";

const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/Shipper/liftingbg.png");
  background-repeat: no-repeat;
  background-size: cover;
  padding-block: 5rem;
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const Description = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 18pt;
  font-weight: 300;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const SignUp = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 4rem;
  height: 3rem;
  margin-top: 2rem;
`;
const Lifting = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchUserSesssion = async () => {
      const result = await localStorage.getItem("@user");
      setUser(JSON.parse(result));
    };
    fetchUserSesssion();
  }, []);
  return (
    <Container>
      <Row justify="center" align="middle">
        <Col sm={22} xs={22} md={16} lg={16} xl={16} xxl={12}>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Title>Let us do the heavy lifting</Title>
          </AnimationOnScroll>
          <AnimationOnScroll animateIn="animate__fadeInUp">
            <Description>
              Our end-to-end services don’t stop at the drop-off. And you don’t
              need to add another job to your to-do list. Take the hassle out of
              unpacking, assembly and installation and let us take care of it.
              Don’t worry, we’ve got this.
            </Description>
          </AnimationOnScroll>
          <Row justify="center">
            <AnimationOnScroll animateIn="animate__fadeInUp">
              <SignUp
                type="primary"
                onClick={() => (user ? null : router.push("/sign-up"))}
              >
                SIGN UP TODAY
              </SignUp>
            </AnimationOnScroll>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Lifting;
